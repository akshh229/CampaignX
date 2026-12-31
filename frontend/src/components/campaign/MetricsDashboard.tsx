import { motion } from "framer-motion";
import { TrendingUp, BarChart3, MousePointerClick, Mail, Trophy, Activity } from "lucide-react";

interface VariantMetrics {
  label: string;
  openRate: number;
  clickRate: number;
  score: number;
  isWinner?: boolean;
}

interface MetricsDashboardProps {
  variantA: VariantMetrics;
  variantB: VariantMetrics;
  iteration: number;
  maxIterations: number;
  campaignStatus: "running" | "optimizing" | "completed" | "paused";
}

const ScoreBar = ({
  score,
  maxScore = 100,
  color,
  delay = 0,
}: {
  score: number;
  maxScore?: number;
  color: string;
  delay?: number;
}) => {
  const pct = Math.min(100, Math.max(0, (score / maxScore) * 100));
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full rounded-full ${color}`}
      />
    </div>
  );
};

const VariantCard = ({ variant, index }: { variant: VariantMetrics; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, delay: index * 0.08 }}
    className={`card-elevated relative overflow-hidden ${
      variant.isWinner
        ? "border-gold/55 ring-1 ring-gold/30"
        : ""
    }`}
  >
    <div
      className={`h-0.5 w-full ${
        variant.isWinner
          ? "bg-gradient-to-r from-gold via-amber-400 to-gold/60"
          : "bg-border/70"
      }`}
    />
    <div className="p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h4 className="font-display text-lg font-semibold text-foreground">
              {variant.label}
            </h4>
            {variant.isWinner && (
              <span className="badge-active border-gold/40 bg-gold/15 text-foreground">
                <Trophy className="h-3 w-3 text-gold" />
                Winner
              </span>
            )}
          </div>
          <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Composite Score
          </span>
        </div>
        <span
          className={`text-mono-num text-2xl font-semibold tracking-tight ${
            variant.isWinner ? "text-foreground" : "text-muted-foreground"
          }`}
        >
          {variant.score.toFixed(3)}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px]">
            <span className="text-foreground/85">Open Rate</span>
            <span className="text-mono-num text-muted-foreground">
              <strong className="font-medium text-foreground">
                {variant.openRate.toFixed(1)}%
              </strong>{" "}
              <span className="text-muted-foreground/70">× 0.3</span>
            </span>
          </div>
          <ScoreBar score={variant.openRate} maxScore={100} color="bg-teal" delay={0.1} />
        </div>

        <div>
          <div className="mb-1.5 flex items-baseline justify-between font-mono text-[11px]">
            <span className="text-foreground/85">Click Rate</span>
            <span className="text-mono-num text-muted-foreground">
              <strong className="font-medium text-foreground">
                {variant.clickRate.toFixed(1)}%
              </strong>{" "}
              <span className="text-muted-foreground/70">× 0.7</span>
            </span>
          </div>
          <ScoreBar score={variant.clickRate} maxScore={100} color="bg-navy" delay={0.2} />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5 font-mono text-[11px] text-muted-foreground">
        <span>(click × 0.7) + (open × 0.3)</span>
        <span className="text-mono-num font-medium text-foreground">
          {variant.score.toFixed(3)}
        </span>
      </div>
    </div>
  </motion.div>
);

const statusLabels: Record<string, { label: string; className: string }> = {
  running: { label: "Running", className: "badge-active" },
  optimizing: { label: "Optimizing", className: "badge-pending" },
  completed: { label: "Completed", className: "badge-active" },
  paused: { label: "Paused", className: "badge-status border border-border bg-secondary text-muted-foreground" },
};

const MetricsDashboard = ({
  variantA,
  variantB,
  iteration,
  maxIterations,
  campaignStatus,
}: MetricsDashboardProps) => {
  const status = statusLabels[campaignStatus];
  const bestVariant = variantA.score >= variantB.score ? variantA : variantB;

  const kpis = [
    {
      label: "Best Open Rate",
      value: `${bestVariant.openRate.toFixed(1)}%`,
      icon: Mail,
      accent: "text-teal",
    },
    {
      label: "Best Click Rate",
      value: `${bestVariant.clickRate.toFixed(1)}%`,
      icon: MousePointerClick,
      accent: "text-navy",
    },
    {
      label: "Peak Score",
      value: bestVariant.score.toFixed(3),
      icon: BarChart3,
      accent: "text-gold",
    },
    {
      label: "Round",
      value: `${iteration} / ${maxIterations}`,
      icon: TrendingUp,
      accent: "text-forest",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="space-y-6"
    >
      <div className="flex flex-col gap-3 border-b border-border/80 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="eyebrow-label text-gold">
            <Activity className="h-3.5 w-3.5" />
            Live Telemetry
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground">
            Campaign Performance
          </h3>
          <p className="mt-1 font-body text-sm text-muted-foreground">
            Iteration {iteration} of {maxIterations} · Weighted objective scoring active
          </p>
        </div>
        <span className={`${status.className} self-start sm:self-auto`}>
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {status.label}
        </span>
      </div>

      {/* Hairline-ruled editorial KPI ledger */}
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4 shadow-[0_1px_2px_0_hsl(222_36%_11%_/_0.04)]">
        {kpis.map(({ label, value, icon: Icon, accent }) => (
          <div key={label} className="bg-card p-4 sm:p-5 transition-colors hover:bg-secondary/35">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                {label}
              </span>
              <Icon className={`h-3.5 w-3.5 ${accent}`} />
            </div>
            <p className="text-mono-num text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <VariantCard variant={variantA} index={0} />
        <VariantCard variant={variantB} index={1} />
      </div>
    </motion.section>
  );
};

export default MetricsDashboard;
