import { motion } from "framer-motion";
import { Brain, Clock, ShieldCheck, TrendingUp } from "lucide-react";

const reasons = [
  {
    index: "01",
    icon: Clock,
    metric: "3 days → 4 min",
    title: "Hours compressed into minutes",
    description:
      "Replace manual spreadsheet segmentation, copy drafts, and back-and-forth scheduling with one auditable execution run.",
  },
  {
    index: "02",
    icon: Brain,
    metric: "100% deterministic",
    title: "Consistent targeting logic",
    description:
      "Every brief passes through the exact same parsing, segmentation, and scoring graph—zero ad-hoc shortcuts or skipped compliance checks.",
  },
  {
    index: "03",
    icon: ShieldCheck,
    metric: "Zero unapproved sends",
    title: "Human governance built in",
    description:
      "Execution halts at a durable Postgres checkpoint until a reviewer signs off—meeting institutional BFSI approval standards.",
  },
  {
    index: "04",
    icon: TrendingUp,
    metric: "3× feedback loops",
    title: "Compounding conversion lift",
    description:
      "Weighted scoring (70% click, 30% open) identifies the weaker variant and automatically regenerates it from performance data.",
  },
];

const WhySection = () => {
  return (
    <section className="border-b border-border bg-card/50 py-20 lg:py-28">
      <div className="section-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left sticky editorial lead */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow-label text-oxblood">
                <span className="h-px w-6 bg-oxblood" />
                02 · Why CampaignX
              </span>
              <h2 className="mt-4 text-3xl font-display font-bold tracking-tight text-foreground sm:text-4xl">
                Built for teams who run campaigns every day.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Financial marketing teams don&apos;t need another chat box. They need an
                operations desk that executes the repetitive loop while preserving full
                review authority.
              </p>
              <div className="mt-8 border-l-2 border-gold pl-4">
                <p className="text-sm italic text-foreground/80">
                  “Automation handles the iteration math. Humans keep final editorial sign-off.”
                </p>
              </div>
            </div>
          </div>

          {/* Right hairline-ruled ledger grid */}
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:col-span-8">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.index}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.35 }}
                  className="group relative bg-card p-8 transition-colors duration-300 hover:bg-background"
                >
                  <div className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground/70">
                      {reason.index}
                    </span>
                    <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-oxblood" />
                  </div>
                  <p className="text-mono-num mt-6 text-xs font-medium uppercase tracking-[0.14em] text-gold">
                    {reason.metric}
                  </p>
                  <h3 className="mt-2 text-xl font-display font-semibold text-foreground">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
