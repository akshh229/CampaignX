import { motion } from "framer-motion";
import { ArrowRight, RefreshCw, ShieldCheck, UserCheck, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FeatureHighlightsProps {
  onGetStarted?: () => void;
}

const FeatureHighlights = ({ onGetStarted }: FeatureHighlightsProps) => {
  return (
    <section className="relative overflow-hidden gradient-navy grain-overlay py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-hairline-grid opacity-60" />

      <div className="section-container relative z-10">
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-sand/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow-label text-gold">
              <span className="h-px w-6 bg-gold" />
              03 · Technical Architecture
            </span>
            <h2 className="mt-4 text-3xl font-display font-bold tracking-tight text-cream sm:text-5xl">
              Engineered for enterprise campaign ops.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-sand/70 sm:text-base">
            Every layer—from runtime API discovery to durable state checkpointing—is
            designed for reliability and full auditability.
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Card 1: Wide OpenAPI Discovery */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="dark-panel rounded-2xl border border-sand/15 p-7 lg:col-span-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/15 text-gold ring-1 ring-gold/25">
                <Workflow className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold text-cream">
                  Dynamic OpenAPI Tool Calling
                </h3>
                <p className="font-mono text-[11px] text-sand/50">
                  tools/dynamic_tools.py
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-sand/75">
              Instead of hardcoding brittle integrations, the agent reads the upstream
              OpenAPI schema at runtime, synthesizes typed tools, and gracefully falls
              back to the bundled 5,000-customer cohort if the API host is unreachable.
            </p>
            <div className="mt-6 space-y-2 rounded-xl border border-sand/10 bg-navy/70 p-4 font-mono text-xs">
              {[
                ["GET", "/customers", "get_customer_cohort"],
                ["POST", "/campaigns/schedule", "schedule_campaign"],
                ["GET", "/campaigns/{id}/report", "get_campaign_report"],
              ].map(([method, route, toolName]) => (
                <div
                  key={route}
                  className="flex flex-wrap items-center justify-between gap-2 border-b border-sand/[0.08] pb-2 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                        method === "POST"
                          ? "bg-gold/20 text-gold"
                          : "bg-teal/40 text-emerald-200"
                      }`}
                    >
                      {method}
                    </span>
                    <span className="text-sand/85">{route}</span>
                  </div>
                  <span className="text-sand/45">→ {toolName}()</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: LangGraph Interrupt */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.35 }}
            className="dark-panel flex flex-col justify-between rounded-2xl border border-sand/15 p-7 lg:col-span-5"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-oxblood/25 text-cream ring-1 ring-oxblood/50">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-display font-semibold text-cream">
                LangGraph Interrupt Approval
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sand/75">
                True stateful pause/resume powered by a Postgres SQLAlchemy checkpointer—safe
                across serverless cold starts and multi-instance deployments.
              </p>
            </div>
            <div className="mt-6 flex items-center justify-between rounded-xl border border-sand/15 bg-navy/70 px-4 py-3 font-mono text-[11px]">
              <span className="text-sand/70">state: content_ready</span>
              <span className="inline-flex items-center gap-1.5 text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-subtle" />
                interrupt()
              </span>
            </div>
          </motion.div>

          {/* Card 3: Demographic Personalization */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.35 }}
            className="dark-panel rounded-2xl border border-sand/15 p-7 lg:col-span-5"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal/25 text-emerald-200 ring-1 ring-teal/50">
              <UserCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-xl font-display font-semibold text-cream">
              Demographic Personalization
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-sand/75">
              Automatically adapts campaign offers and messaging rules for high-value
              segments—including bonus interest rates for female senior citizens.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px]">
              <span className="rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-gold">
                Female · 60+ → +0.25%
              </span>
              <span className="rounded-full border border-sand/15 bg-sand/[0.06] px-3 py-1 text-sand/80">
                Inactive: configurable
              </span>
            </div>
          </motion.div>

          {/* Card 4: Wide A/B Optimization Loop */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.35 }}
            className="dark-panel rounded-2xl border border-sand/15 p-7 lg:col-span-7"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-forest/30 text-emerald-200 ring-1 ring-forest/50">
                  <RefreshCw className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-display font-semibold text-cream">
                    A/B Auto-Optimization Loop
                  </h3>
                  <p className="font-mono text-[11px] text-sand/50">
                    3 iterations max · Click-weighted
                  </p>
                </div>
              </div>
              <span className="hidden rounded-full border border-forest/40 bg-forest/20 px-2.5 py-1 font-mono text-[10px] text-emerald-200 sm:inline-flex">
                +20.2% lift
              </span>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { round: "Round 01", score: "0.114", winner: "B", width: "62%" },
                { round: "Round 02", score: "0.129", winner: "B", width: "76%" },
                { round: "Round 03", score: "0.137", winner: "A", width: "92%" },
              ].map((r, idx) => (
                <div
                  key={r.round}
                  className={`rounded-xl border p-3.5 ${
                    idx === 2
                      ? "border-gold/45 bg-gold/10"
                      : "border-sand/10 bg-navy/60"
                  }`}
                >
                  <span className="font-mono text-[10px] text-sand/55">{r.round}</span>
                  <p className={`text-mono-num mt-1 text-lg font-semibold ${idx === 2 ? "text-gold" : "text-cream"}`}>
                    {r.score}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sand/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: r.width }}
                      transition={{ duration: 0.75, delay: 0.1 * idx }}
                      className={`h-full rounded-full ${idx === 2 ? "bg-gold" : "bg-sand/40"}`}
                    />
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-sand/60">Lead: Variant {r.winner}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Closing editorial CTA strip */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-gold/25 bg-gradient-to-r from-navy/85 via-navy-soft/80 to-navy/85 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <p className="eyebrow-label text-gold">Ready to test a live brief?</p>
            <h3 className="mt-2 text-2xl font-display font-bold text-cream sm:text-3xl">
              Run the 5,000-customer XDeposit simulation now.
            </h3>
          </div>
          {onGetStarted && (
            <Button
              size="lg"
              onClick={onGetStarted}
              className="group h-12 rounded-lg bg-gold px-7 text-sm font-semibold text-navy shadow-md transition-all hover:bg-gold/90 hover:-translate-y-0.5 flex-shrink-0"
            >
              Open Campaign Workspace
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeatureHighlights;
