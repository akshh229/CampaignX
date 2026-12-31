import { motion } from "framer-motion";
import { Clock, Target, TestTubes } from "lucide-react";

interface StrategyData {
  sendTime: string;
  targeting: string;
  testStrategy: string;
}

interface StrategySummaryProps {
  data: StrategyData;
}

const StrategySummary = ({ data }: StrategySummaryProps) => {
  const items = [
    { label: "Send Window", value: data.sendTime, icon: Clock },
    { label: "Targeting", value: data.targeting, icon: Target },
    { label: "Test Strategy", value: data.testStrategy, icon: TestTubes },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="card-elevated overflow-hidden"
    >
      <div className="flex items-center justify-between border-b border-border/70 px-5 py-3.5">
        <h3 className="font-display text-base font-semibold text-foreground">Strategy</h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          node: plan
        </span>
      </div>

      <div className="divide-y divide-border/60">
        {items.map(({ label, value, icon: Icon }) => (
          <div key={label} className="flex items-start gap-3 px-5 py-3.5">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border/80 bg-secondary/70">
              <Icon className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                {label}
              </span>
              <p className="mt-0.5 break-words font-body text-sm leading-relaxed text-foreground">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default StrategySummary;
