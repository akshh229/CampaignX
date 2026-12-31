import { motion } from "framer-motion";
import { FileText, Clock } from "lucide-react";

interface AuditEntry {
  id: string;
  action: string;
  agent: string;
  timestamp: string;
  detail?: string;
}

interface AuditLogProps {
  entries: AuditEntry[];
}

const AuditLog = ({ entries }: AuditLogProps) => {
  if (entries.length === 0) {
    return (
      <div className="card-elevated p-8 text-center">
        <FileText className="mx-auto mb-2 h-5 w-5 text-muted-foreground" />
        <p className="font-body text-sm text-muted-foreground">No audit entries recorded yet.</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-elevated overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <FileText className="h-3.5 w-3.5 text-gold" />
          <h3 className="font-display text-base font-semibold text-foreground">Audit Log</h3>
        </div>
        <span className="text-mono-num font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          {entries.length} entries
        </span>
      </div>

      <div className="max-h-80 divide-y divide-border/60 overflow-y-auto px-5">
        {entries.map((entry) => (
          <div key={entry.id} className="py-3">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-body text-xs font-semibold text-foreground">
                {entry.action}
              </span>
              <span className="text-mono-num inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-muted-foreground">
                <Clock className="h-2.5 w-2.5" />
                {entry.timestamp}
              </span>
            </div>
            <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-gold/90">
              {entry.agent}
            </span>
            {entry.detail && (
              <p className="mt-1 break-words font-body text-xs leading-relaxed text-muted-foreground">
                {entry.detail}
              </p>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AuditLog;
