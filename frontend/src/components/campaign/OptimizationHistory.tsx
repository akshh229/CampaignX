import { motion } from "framer-motion";
import { RefreshCw, Trophy } from "lucide-react";

interface IterationRecord {
  iteration: number;
  variantAScore: number;
  variantBScore: number;
  winner: "A" | "B";
  action: string;
}

interface OptimizationHistoryProps {
  iterations: IterationRecord[];
}

const OptimizationHistory = ({ iterations }: OptimizationHistoryProps) => {
  if (iterations.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-elevated overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <RefreshCw className="h-4 w-4 text-gold" />
          <h3 className="font-display text-lg font-semibold text-foreground">
            Optimization Ledger
          </h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          {iterations.length} round{iterations.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Mobile stacked view */}
      <div className="divide-y divide-border/70 sm:hidden">
        {iterations.map((iter) => (
          <div key={iter.iteration} className="space-y-2.5 p-4 text-sm font-body">
            <div className="flex items-center justify-between gap-2">
              <span className="text-mono-num text-xs font-semibold uppercase tracking-wider text-foreground">
                Round 0{iter.iteration}
              </span>
              <span className="badge-active whitespace-nowrap">
                <Trophy className="h-3 w-3" />
                Variant {iter.winner}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 rounded-lg border border-border/70 bg-background/80 p-2.5 font-mono text-xs">
              <div>
                <span className="block text-[10px] uppercase text-muted-foreground">Variant A</span>
                <span
                  className={`text-mono-num font-semibold ${
                    iter.winner === "A" ? "text-forest" : "text-muted-foreground"
                  }`}
                >
                  {iter.variantAScore.toFixed(3)}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase text-muted-foreground">Variant B</span>
                <span
                  className={`text-mono-num font-semibold ${
                    iter.winner === "B" ? "text-forest" : "text-muted-foreground"
                  }`}
                >
                  {iter.variantBScore.toFixed(3)}
                </span>
              </div>
            </div>
            <p className="break-words text-xs leading-relaxed text-muted-foreground">{iter.action}</p>
          </div>
        ))}
      </div>

      {/* Desktop table view */}
      <div className="hidden overflow-x-auto sm:block">
        <table className="w-full min-w-[560px] text-sm font-body">
          <thead>
            <tr className="border-b border-border/70 bg-secondary/40">
              <th className="py-3 pl-6 pr-4 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Round
              </th>
              <th className="py-3 pr-4 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Variant A
              </th>
              <th className="py-3 pr-4 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Variant B
              </th>
              <th className="py-3 pr-4 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Leader
              </th>
              <th className="py-3 pr-6 text-left font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Action Taken
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {iterations.map((iter) => (
              <tr key={iter.iteration} className="transition-colors hover:bg-secondary/30">
                <td className="text-mono-num py-3.5 pl-6 pr-4 font-medium text-foreground">
                  {String(iter.iteration).padStart(2, "0")}
                </td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`text-mono-num ${
                      iter.winner === "A" ? "font-semibold text-forest" : "text-muted-foreground"
                    }`}
                  >
                    {iter.variantAScore.toFixed(3)}
                  </span>
                </td>
                <td className="py-3.5 pr-4">
                  <span
                    className={`text-mono-num ${
                      iter.winner === "B" ? "font-semibold text-forest" : "text-muted-foreground"
                    }`}
                  >
                    {iter.variantBScore.toFixed(3)}
                  </span>
                </td>
                <td className="py-3.5 pr-4">
                  <span className="badge-active whitespace-nowrap">
                    <Trophy className="h-3 w-3" />
                    Variant {iter.winner}
                  </span>
                </td>
                <td className="py-3.5 pr-6 text-xs leading-relaxed text-muted-foreground">
                  {iter.action}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default OptimizationHistory;
