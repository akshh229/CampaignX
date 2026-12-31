import { motion } from "framer-motion";
import { UserCheck, UserX } from "lucide-react";

interface SegmentData {
  totalAudience: number;
  groupA: { name: string; count: number };
  groupB: { name: string; count: number };
  excludedInactive: boolean;
}

interface SegmentSummaryProps {
  data: SegmentData;
}

const SegmentSummary = ({ data }: SegmentSummaryProps) => {
  const splitSum = Math.max(1, data.groupA.count + data.groupB.count);
  const pctA = Math.round((data.groupA.count / splitSum) * 100);
  const pctB = 100 - pctA;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-elevated overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-3.5">
        <h3 className="font-display text-base font-semibold text-foreground">Segmentation</h3>
        <span className="text-mono-num font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          {data.totalAudience.toLocaleString()} rows
        </span>
      </div>

      <div className="space-y-4 p-5">
        {/* Visual allocation split bar */}
        <div>
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <span>A · {pctA}%</span>
            <span>B · {pctB}%</span>
          </div>
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-secondary">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pctA}%` }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-teal"
            />
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${pctB}%` }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="h-full bg-gold"
            />
          </div>
        </div>

        {/* Hairline metric ledger */}
        <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
          <div className="bg-background/85 px-2.5 py-3 text-center">
            <p className="text-mono-num text-base font-semibold text-foreground">
              {data.totalAudience.toLocaleString()}
            </p>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              Total
            </span>
          </div>
          <div className="bg-background/85 px-2.5 py-3 text-center">
            <p className="text-mono-num text-base font-semibold text-teal">
              {data.groupA.count.toLocaleString()}
            </p>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              Group A
            </span>
          </div>
          <div className="bg-background/85 px-2.5 py-3 text-center">
            <p className="text-mono-num text-base font-semibold text-gold">
              {data.groupB.count.toLocaleString()}
            </p>
            <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              Group B
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-border/70 bg-secondary/45 px-3 py-2 text-xs font-body text-muted-foreground">
          {data.excludedInactive ? (
            <UserX className="h-3.5 w-3.5 shrink-0 text-terracotta" />
          ) : (
            <UserCheck className="h-3.5 w-3.5 shrink-0 text-forest" />
          )}
          <span>
            {data.excludedInactive
              ? "Inactive users excluded per brief"
              : "Inactive users included per brief"}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default SegmentSummary;
