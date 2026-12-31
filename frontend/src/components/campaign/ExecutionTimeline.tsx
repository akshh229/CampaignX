import { motion } from "framer-motion";
import { Check, Loader2, Circle, AlertCircle } from "lucide-react";

interface TimelineStep {
  id: number;
  name: string;
  status: "completed" | "active" | "pending" | "error";
  timestamp?: string;
  detail?: string;
}

interface ExecutionTimelineProps {
  steps: TimelineStep[];
}

const statusConfig = {
  completed: {
    icon: Check,
    dotClass: "border-forest bg-forest text-cream",
    lineClass: "bg-forest/70",
    textClass: "text-foreground font-medium",
    indexClass: "text-forest",
  },
  active: {
    icon: Loader2,
    dotClass: "border-gold bg-gold/15 text-gold ring-4 ring-gold/15",
    lineClass: "bg-border",
    textClass: "text-foreground font-semibold",
    indexClass: "text-gold",
  },
  pending: {
    icon: Circle,
    dotClass: "border-border bg-secondary/70 text-muted-foreground/70",
    lineClass: "bg-border",
    textClass: "text-muted-foreground",
    indexClass: "text-muted-foreground/60",
  },
  error: {
    icon: AlertCircle,
    dotClass: "border-oxblood bg-oxblood text-cream",
    lineClass: "bg-oxblood/30",
    textClass: "text-oxblood font-medium",
    indexClass: "text-oxblood",
  },
};

const ExecutionTimeline = ({ steps }: ExecutionTimelineProps) => {
  const completedCount = steps.filter((s) => s.status === "completed").length;
  const pct = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-elevated overflow-hidden"
    >
      <div className="border-b border-border/70 px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-base font-semibold text-foreground">Agent Execution</h3>
          <span className="text-mono-num text-[11px] font-medium text-muted-foreground">
            {completedCount}/{steps.length} · {pct}%
          </span>
        </div>
        <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-secondary">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-gradient-to-r from-navy via-forest to-gold"
          />
        </div>
      </div>

      <div className="p-5">
        {steps.map((step, i) => {
          const config = statusConfig[step.status];
          const Icon = config.icon;
          const isLast = i === steps.length - 1;

          return (
            <div key={step.id} className="flex gap-3.5">
              <div className="flex flex-col items-center">
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all ${config.dotClass}`}
                >
                  <Icon
                    className={`h-3 w-3 ${step.status === "active" ? "animate-spin" : ""} ${
                      step.status === "pending" ? "h-2 w-2 fill-current" : ""
                    }`}
                  />
                </div>
                {!isLast && <div className={`my-1 w-px flex-1 min-h-[20px] ${config.lineClass}`} />}
              </div>

              <div className={`min-w-0 flex-1 ${isLast ? "" : "pb-4"}`}>
                <div className="flex items-baseline justify-between gap-2">
                  <p className={`text-sm font-body leading-tight ${config.textClass}`}>
                    {step.name}
                  </p>
                  <span className={`text-mono-num shrink-0 text-[10px] ${config.indexClass}`}>
                    {String(step.id).padStart(2, "0")}
                  </span>
                </div>
                {step.detail && (
                  <p className="mt-0.5 text-xs font-body text-muted-foreground leading-relaxed">
                    {step.detail}
                  </p>
                )}
                {step.timestamp && (
                  <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-muted-foreground/75">
                    {step.timestamp}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ExecutionTimeline;
