import { motion } from "framer-motion";
import { Calendar, ChevronRight, Trophy, RotateCcw, Layers, CheckCircle2, BarChart3 } from "lucide-react";

interface CampaignRecord {
  id: string;
  threadId?: string;
  name: string;
  product: string;
  status: "completed" | "running" | "paused" | "failed";
  iterations: number;
  winningVariant?: string;
  topScore?: number;
  date: string;
}

interface CampaignHistoryProps {
  campaigns: CampaignRecord[];
  onSelect?: (record: CampaignRecord) => void;
}

const statusStyles: Record<string, string> = {
  completed: "badge-active",
  running: "badge-pending",
  paused: "badge-status border border-border bg-secondary text-muted-foreground",
  failed: "badge-error",
};

const CampaignHistory = ({ campaigns, onSelect }: CampaignHistoryProps) => {
  if (campaigns.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-elevated relative overflow-hidden p-12 text-center sm:p-16"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-secondary/70">
          <RotateCcw className="h-5 w-5 text-muted-foreground" />
        </div>
        <h4 className="font-display text-xl font-semibold text-foreground">No campaign runs yet</h4>
        <p className="mx-auto mt-2 max-w-sm font-body text-sm text-muted-foreground">
          Launch your first brief from the Workspace to record checkpoints, proofs, and optimization scores here.
        </p>
      </motion.div>
    );
  }

  const completedCount = campaigns.filter((c) => c.status === "completed").length;
  const peakScore = campaigns.reduce(
    (max, c) => (c.topScore !== undefined && c.topScore > max ? c.topScore : max),
    0,
  );

  return (
    <div className="space-y-6">
      {/* Editorial summary strip */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3 shadow-[0_1px_2px_0_hsl(222_36%_11%_/_0.04)]">
        <div className="bg-card px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Total Runs
            </span>
            <Layers className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
          <p className="text-mono-num mt-1.5 text-2xl font-semibold text-foreground">
            {campaigns.length}
          </p>
        </div>
        <div className="bg-card px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Completed
            </span>
            <CheckCircle2 className="h-3.5 w-3.5 text-forest" />
          </div>
          <p className="text-mono-num mt-1.5 text-2xl font-semibold text-foreground">
            {completedCount}
          </p>
        </div>
        <div className="bg-card px-5 py-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Peak Score
            </span>
            <BarChart3 className="h-3.5 w-3.5 text-gold" />
          </div>
          <p className="text-mono-num mt-1.5 text-2xl font-semibold text-foreground">
            {peakScore > 0 ? peakScore.toFixed(3) : "-"}
          </p>
        </div>
      </div>

      {/* Ledger list */}
      <div className="card-elevated divide-y divide-border/70 overflow-hidden">
        {campaigns.map((campaign, i) => (
          <motion.button
            key={campaign.id}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileTap={{ scale: 0.99 }}
            transition={{ delay: i * 0.05, duration: 0.3 }}
            onClick={() => onSelect?.(campaign)}
            className="group flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/45 sm:px-6 sm:py-5"
          >
            <span className="hidden text-mono-num w-7 shrink-0 text-xs text-muted-foreground/70 sm:block">
              {String(campaigns.length - i).padStart(2, "0")}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <h4 className="truncate font-display text-base font-semibold text-foreground group-hover:text-primary">
                  {campaign.name}
                </h4>
                <span className={statusStyles[campaign.status]}>
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {campaign.status}
                </span>
              </div>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3 w-3" />
                  {campaign.date}
                </span>
                <span className="text-foreground/75">{campaign.product}</span>
                <span>
                  {campaign.iterations} round{campaign.iterations !== 1 ? "s" : ""}
                </span>
                {campaign.topScore !== undefined && (
                  <span className="text-mono-num inline-flex items-center gap-1 font-medium text-foreground">
                    <Trophy className="h-3 w-3 text-gold" />
                    {campaign.topScore.toFixed(3)}
                    {campaign.winningVariant ? ` (Var ${campaign.winningVariant})` : ""}
                  </span>
                )}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              {campaign.threadId && (
                <span className="hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 md:inline">
                  Open Run
                </span>
              )}
              <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default CampaignHistory;
