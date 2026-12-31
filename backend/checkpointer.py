from __future__ import annotations

from collections.abc import AsyncIterator, Iterator, Sequence
from typing import Any

from langchain_core.runnables import RunnableConfig
from langgraph.checkpoint.base import (
    WRITES_IDX_MAP,
    BaseCheckpointSaver,
    ChannelVersions,
    Checkpoint,
    CheckpointMetadata,
    CheckpointTuple,
    SerializerProtocol,
    get_checkpoint_id,
    get_checkpoint_metadata,
    writes_sort_key,
)

from database import (
    LangGraphBlob,
    LangGraphCheckpoint,
    LangGraphWrite,
    SessionLocal,
    init_db,
)


class SQLAlchemyCheckpointSaver(BaseCheckpointSaver[str]):
    """Persistent LangGraph checkpointer backed by SQLAlchemy (Postgres or SQLite)."""

    def __init__(self, *, serde: SerializerProtocol | None = None) -> None:
        super().__init__(serde=serde)

    def _load_blobs(
        self,
        db,
        thread_id: str,
        checkpoint_ns: str,
        versions: ChannelVersions,
    ) -> dict[str, Any]:
        if not versions:
            return {}
        rows = (
            db.query(LangGraphBlob)
            .filter(
                LangGraphBlob.thread_id == thread_id,
                LangGraphBlob.checkpoint_ns == checkpoint_ns,
            )
            .all()
        )
        blob_map = {(r.channel, r.version): (r.value_type, r.value_blob) for r in rows}
        result: dict[str, Any] = {}
        for channel, version in versions.items():
            entry = blob_map.get((channel, str(version)))
            if not entry or entry[0] == "empty":
                continue
            result[channel] = self.serde.loads_typed(entry)
        return result

    def _ordered_writes(
        self, db, thread_id: str, checkpoint_ns: str, checkpoint_id: str
    ) -> list[tuple[str, str, tuple[str, bytes], str]]:
        rows = (
            db.query(LangGraphWrite)
            .filter(
                LangGraphWrite.thread_id == thread_id,
                LangGraphWrite.checkpoint_ns == checkpoint_ns,
                LangGraphWrite.checkpoint_id == checkpoint_id,
            )
            .all()
        )
        items = [
            (r.task_id, r.idx, r.channel, (r.value_type, r.value_blob), r.task_path)
            for r in rows
        ]
        items.sort(key=lambda item: writes_sort_key(item[4], item[0], item[1]))
        return [(task_id, channel, blob, task_path) for task_id, _, channel, blob, task_path in items]

    def _to_tuple(
        self, db, row: LangGraphCheckpoint, config: RunnableConfig | None = None
    ) -> CheckpointTuple:
        checkpoint_data: Checkpoint = self.serde.loads_typed(
            (row.checkpoint_type, row.checkpoint_blob)
        )
        metadata: CheckpointMetadata = self.serde.loads_typed(
            (row.metadata_type, row.metadata_blob)
        )
        writes = self._ordered_writes(db, row.thread_id, row.checkpoint_ns, row.checkpoint_id)
        resolved_config: RunnableConfig = config or {
            "configurable": {
                "thread_id": row.thread_id,
                "checkpoint_ns": row.checkpoint_ns,
                "checkpoint_id": row.checkpoint_id,
            }
        }
        return CheckpointTuple(
            config=resolved_config,
            checkpoint={
                **checkpoint_data,
                "channel_values": self._load_blobs(
                    db,
                    row.thread_id,
                    row.checkpoint_ns,
                    checkpoint_data["channel_versions"],
                ),
            },
            metadata=metadata,
            pending_writes=[
                (task_id, channel, self.serde.loads_typed(blob))
                for task_id, channel, blob, _ in writes
            ],
            parent_config=(
                {
                    "configurable": {
                        "thread_id": row.thread_id,
                        "checkpoint_ns": row.checkpoint_ns,
                        "checkpoint_id": row.parent_checkpoint_id,
                    }
                }
                if row.parent_checkpoint_id
                else None
            ),
        )

    def get_tuple(self, config: RunnableConfig) -> CheckpointTuple | None:
        init_db()
        thread_id = config["configurable"]["thread_id"]
        checkpoint_ns = config["configurable"].get("checkpoint_ns", "")
        checkpoint_id = get_checkpoint_id(config)

        with SessionLocal() as db:
            query = db.query(LangGraphCheckpoint).filter(
                LangGraphCheckpoint.thread_id == thread_id,
                LangGraphCheckpoint.checkpoint_ns == checkpoint_ns,
            )
            if checkpoint_id:
                row = query.filter(LangGraphCheckpoint.checkpoint_id == checkpoint_id).first()
                if not row:
                    return None
                return self._to_tuple(db, row, config)

            row = query.order_by(LangGraphCheckpoint.checkpoint_id.desc()).first()
            if not row:
                return None
            return self._to_tuple(db, row)

    def list(
        self,
        config: RunnableConfig | None,
        *,
        filter: dict[str, Any] | None = None,
        before: RunnableConfig | None = None,
        limit: int | None = None,
    ) -> Iterator[CheckpointTuple]:
        init_db()
        with SessionLocal() as db:
            query = db.query(LangGraphCheckpoint)
            if config:
                query = query.filter(
                    LangGraphCheckpoint.thread_id == config["configurable"]["thread_id"]
                )
                if (ns := config["configurable"].get("checkpoint_ns")) is not None:
                    query = query.filter(LangGraphCheckpoint.checkpoint_ns == ns)
                if cp_id := get_checkpoint_id(config):
                    query = query.filter(LangGraphCheckpoint.checkpoint_id == cp_id)
            if before and (before_id := get_checkpoint_id(before)):
                query = query.filter(LangGraphCheckpoint.checkpoint_id < before_id)

            rows = query.order_by(LangGraphCheckpoint.checkpoint_id.desc()).all()
            emitted = 0
            for row in rows:
                if limit is not None and emitted >= limit:
                    break
                item = self._to_tuple(db, row)
                if filter and not all(
                    item.metadata.get(k) == v for k, v in filter.items()
                ):
                    continue
                emitted += 1
                yield item

    def put(
        self,
        config: RunnableConfig,
        checkpoint: Checkpoint,
        metadata: CheckpointMetadata,
        new_versions: ChannelVersions,
    ) -> RunnableConfig:
        init_db()
        c = checkpoint.copy()
        thread_id = config["configurable"]["thread_id"]
        checkpoint_ns = config["configurable"].get("checkpoint_ns", "")
        values: dict[str, Any] = c.pop("channel_values")  # type: ignore[misc]
        cp_type, cp_blob = self.serde.dumps_typed(c)
        md_type, md_blob = self.serde.dumps_typed(get_checkpoint_metadata(config, metadata))

        with SessionLocal() as db:
            for channel, version in new_versions.items():
                val_type, val_blob = (
                    self.serde.dumps_typed(values[channel])
                    if channel in values
                    else ("empty", b"")
                )
                db.merge(
                    LangGraphBlob(
                        thread_id=thread_id,
                        checkpoint_ns=checkpoint_ns,
                        channel=channel,
                        version=str(version),
                        value_type=val_type,
                        value_blob=val_blob,
                    )
                )

            db.merge(
                LangGraphCheckpoint(
                    thread_id=thread_id,
                    checkpoint_ns=checkpoint_ns,
                    checkpoint_id=checkpoint["id"],
                    parent_checkpoint_id=config["configurable"].get("checkpoint_id"),
                    checkpoint_type=cp_type,
                    checkpoint_blob=cp_blob,
                    metadata_type=md_type,
                    metadata_blob=md_blob,
                )
            )
            db.commit()

        return {
            "configurable": {
                "thread_id": thread_id,
                "checkpoint_ns": checkpoint_ns,
                "checkpoint_id": checkpoint["id"],
            }
        }

    def put_writes(
        self,
        config: RunnableConfig,
        writes: Sequence[tuple[str, Any]],
        task_id: str,
        task_path: str = "",
    ) -> None:
        init_db()
        thread_id = config["configurable"]["thread_id"]
        checkpoint_ns = config["configurable"].get("checkpoint_ns", "")
        checkpoint_id = config["configurable"]["checkpoint_id"]

        with SessionLocal() as db:
            existing_indices = {
                row.idx
                for row in db.query(LangGraphWrite.idx)
                .filter(
                    LangGraphWrite.thread_id == thread_id,
                    LangGraphWrite.checkpoint_ns == checkpoint_ns,
                    LangGraphWrite.checkpoint_id == checkpoint_id,
                    LangGraphWrite.task_id == task_id,
                )
                .all()
            }
            for idx, (channel, value) in enumerate(writes):
                write_idx = WRITES_IDX_MAP.get(channel, idx)
                if write_idx >= 0 and write_idx in existing_indices:
                    continue
                val_type, val_blob = self.serde.dumps_typed(value)
                db.merge(
                    LangGraphWrite(
                        thread_id=thread_id,
                        checkpoint_ns=checkpoint_ns,
                        checkpoint_id=checkpoint_id,
                        task_id=task_id,
                        idx=write_idx,
                        channel=channel,
                        value_type=val_type,
                        value_blob=val_blob,
                        task_path=task_path,
                    )
                )
            db.commit()

    def delete_thread(self, thread_id: str) -> None:
        init_db()
        with SessionLocal() as db:
            db.query(LangGraphWrite).filter(LangGraphWrite.thread_id == thread_id).delete()
            db.query(LangGraphBlob).filter(LangGraphBlob.thread_id == thread_id).delete()
            db.query(LangGraphCheckpoint).filter(LangGraphCheckpoint.thread_id == thread_id).delete()
            db.commit()

    async def aget_tuple(self, config: RunnableConfig) -> CheckpointTuple | None:
        return self.get_tuple(config)

    async def alist(
        self,
        config: RunnableConfig | None,
        *,
        filter: dict[str, Any] | None = None,
        before: RunnableConfig | None = None,
        limit: int | None = None,
    ) -> AsyncIterator[CheckpointTuple]:
        for item in self.list(config, filter=filter, before=before, limit=limit):
            yield item

    async def aput(
        self,
        config: RunnableConfig,
        checkpoint: Checkpoint,
        metadata: CheckpointMetadata,
        new_versions: ChannelVersions,
    ) -> RunnableConfig:
        return self.put(config, checkpoint, metadata, new_versions)

    async def aput_writes(
        self,
        config: RunnableConfig,
        writes: Sequence[tuple[str, Any]],
        task_id: str,
        task_path: str = "",
    ) -> None:
        self.put_writes(config, writes, task_id, task_path)

    async def adelete_thread(self, thread_id: str) -> None:
        self.delete_thread(thread_id)
