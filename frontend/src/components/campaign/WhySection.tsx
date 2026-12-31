import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Clock, Lock, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { AnimatedCounter, MOTION_EASE, RevealBlock } from "./MotionPrimitives";

const manualSteps = [
  { label: "Brief parsing & spreadsheet prep", hours: "14 hrs", pct: 34 },
  { label: "Cohort filtering & A/B splitting", hours: "18 hrs", pct: 46 },
  { label: "Drafting & legal review cycles", hours: "26 hrs", pct: 68 },
  { label: "Scheduling & post-send score math", hours: "14 hrs", pct: 34 },
];

const autoSteps = [
  { label: "Structured brief extraction", hours: "12 sec", pct: 18 },
  { label: "5,000-row cohort split & slim", hours: "18 sec", pct: 24 },
  { label: "Dual-variant draft + HITL sign-off", hours: "2.8 min", pct: 58 },
  { label: "3-round scoring & optimization", hours: "40 sec", pct: 36 },
];

const WhySection = () => {
  const [mode, setMode] = useState<"compare" | "auto">("compare");

  return (
    <section className="relative overflow-hidden border-b border-border bg-ivory/75 py-24 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 bg-dot-matrix-light opacity-55"
        style={{ maskImage: "radial-gradient(ellipse 80% 70% at 50% 45%, black 20%, transparent 100%)" }}
      />
      <div className="pointer-events-none absolute -left-28 bottom-10 h-[380px] w-[380px] rounded-full bg-teal/[0.08] blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 top-10 h-[360px] w-[360px] rounded-full bg-gold/[0.1] blur-[110px]" />

      <div className="section-container relative z-10">
        <RevealBlock>
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-label rounded-full border border-foreground/10 bg-card px-3 py-1 text-foreground/75">
                <span className="h-1.5 w-1.5 rounded-full bg-oxblood" />
                02 · Time &amp; Control
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-5xl">
                Cut a three-day launch cycle to under four minutes.
              </h2>
            </div>
            <p className="max-w-md font-body text-sm leading-relaxed text-muted-foreground sm:text-base">
              Remove spreadsheet handoffs and copy-paste errors while keeping final sign-off in human hands.
            </p>
          </div>
        </RevealBlock>

        {/* Row 1: Wide Comparison Card */}
        <RevealBlock delay={0.06}>
          <div className="bezel-outer mb-6">
            <SpotlightCard className="bezel-inner p-6 sm:p-9">
              <div className="mb-8 flex flex-col gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold">
                    <Clock className="h-3.5 w-3.5" />
                    Cycle-Time Breakdown
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    <AnimatedCounter to={72} suffix=" hours" /> manual →{" "}
                    <span className="text-forest">
                      <AnimatedCounter to={3.8} decimals={1} suffix=" min" />
                    </span>{" "}
                    automated
                  </h3>
                </div>

                {/* Sliding layoutId segmented toggle */}
                <div className="relative inline-flex self-start rounded-full border border-border bg-background p-1">
                  {[
                    { id: "compare" as const, label: "Side-by-Side" },
                    { id: "auto" as const, label: "CampaignX Only" },
                  ].map((opt) => {
                    const active = mode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setMode(opt.id)}
                        className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                          active ? "text-cream" : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="why-mode-pill"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className={`absolute inset-0 rounded-full shadow-sm ${
                              opt.id === "auto" ? "bg-forest" : "bg-navy"
                            }`}
                          />
                        )}
                        <span className="relative z-10">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={`grid grid-cols-1 gap-8 ${mode === "compare" ? "lg:grid-cols-2" : ""}`}>
                {mode === "compare" && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, ease: MOTION_EASE }}
                    className="space-y-4 rounded-2xl border border-border/80 bg-background/80 p-5 sm:p-6"
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        Manual Workflow
                      </span>
                      <span className="text-mono-num text-xl font-semibold text-oxblood">~72 hrs</span>
                    </div>
                    <div className="space-y-3.5 pt-1">
                      {manualSteps.map((s, idx) => (
                        <div key={s.label}>
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="font-body text-foreground/80">{s.label}</span>
                            <span className="text-mono-num font-medium text-muted-foreground">{s.hours}</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${s.pct}%` }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.7, delay: idx * 0.08, ease: MOTION_EASE }}
                              className="h-full rounded-full bg-oxblood/65"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.div
                  layout
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="space-y-4 rounded-2xl border border-forest/25 bg-forest/[0.04] p-5 sm:p-6"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-forest">
                      <Zap className="h-3.5 w-3.5" />
                      CampaignX Pipeline
                    </span>
                    <span className="text-mono-num text-xl font-semibold text-forest">~3.8 min</span>
                  </div>
                  <div className="space-y-3.5 pt-1">
                    {autoSteps.map((s, idx) => (
                      <div key={s.label}>
                        <div className="mb-1.5 flex items-center justify-between text-xs">
                          <span className="font-body font-medium text-foreground">{s.label}</span>
                          <span className="text-mono-num font-semibold text-forest">{s.hours}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-forest/10">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.pct}%` }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.7, delay: idx * 0.08, ease: MOTION_EASE }}
                            className="h-full rounded-full bg-gradient-to-r from-forest to-teal"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </SpotlightCard>
          </div>
        </RevealBlock>

        {/* Row 2: Asymmetric Trio */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.45fr_1fr_1fr]">
          <RevealBlock delay={0.08}>
            <div className="bezel-outer h-full transition-transform duration-300 hover:-translate-y-1">
              <SpotlightCard className="bezel-inner flex h-full flex-col justify-between p-7">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold">
                      01 · Fixed Rules
                    </span>
                    <span className="font-mono text-[10px] text-forest">VERIFIED</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
                    Same checks on every brief
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                    Every run goes through identical parsing, eligibility filtering, and weighted scoring logic.
                  </p>
                </div>

                <div className="mt-6 space-y-2">
                  {[
                    "Bonus rates checked against brief",
                    "Inactive customer rule applied",
                    "CTA link included in both drafts",
                  ].map((rule, idx) => (
                    <motion.div
                      key={rule}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.35, delay: 0.08 * idx }}
                      className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-background/85 px-3.5 py-2.5 text-xs font-medium text-foreground"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest/15 text-forest">
                        <Check className="h-3 w-3" strokeWidth={2.4} />
                      </span>
                      {rule}
                    </motion.div>
                  ))}
                </div>
              </SpotlightCard>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.16}>
            <div className="bezel-outer h-full transition-transform duration-300 hover:-translate-y-1">
              <SpotlightCard className="bezel-inner flex h-full flex-col justify-between p-7">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-oxblood">
                    02 · Sign-Off Gate
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
                    Human approval required
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                    Postgres checkpoints hold each run until a reviewer approves or rejects it.
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 rounded-xl border border-oxblood/20 bg-oxblood/[0.05] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-gold">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      Gate Policy
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-body text-xs font-semibold text-foreground">
                      <ShieldCheck className="h-3.5 w-3.5 text-forest" />
                      Blocked until approved
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.24}>
            <div className="bezel-outer h-full transition-transform duration-300 hover:-translate-y-1">
              <SpotlightCard className="bezel-inner flex h-full flex-col justify-between p-7">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-teal">
                    03 · Closed Loop
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
                    Score-driven rewrites
                  </h3>
                  <p className="mt-2 font-body text-sm leading-relaxed text-muted-foreground">
                    The trailing variant gets rewritten from report numbers across up to 3 rounds.
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-border/80 bg-background/85 p-4">
                  <div className="mb-2 flex items-center justify-between font-mono text-[10px]">
                    <span className="text-muted-foreground">R1 -&gt; R3 Score</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-forest">
                      <TrendingUp className="h-3 w-3" />
                      +<AnimatedCounter to={20.2} decimals={1} suffix="%" />
                    </span>
                  </div>
                  <svg viewBox="0 0 200 54" className="h-12 w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="why-spark" x1="0" y1="0" x2="0" y2="54" gradientUnits="userSpaceOnUse">
                        <stop stopColor="hsl(37 64% 52% / 0.35)" />
                        <stop offset="1" stopColor="hsl(37 64% 52% / 0)" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.9, delay: 0.25 }}
                      d="M 4 44 C 55 40, 82 28, 118 22 C 152 16, 174 12, 196 8 L 196 54 L 4 54 Z"
                      fill="url(#why-spark)"
                    />
                    <motion.path
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 1.1, ease: MOTION_EASE }}
                      d="M 4 44 C 55 40, 82 28, 118 22 C 152 16, 174 12, 196 8"
                      fill="none"
                      stroke="hsl(37 64% 52%)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <motion.circle
                      cx="196"
                      cy="8"
                      r="4"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ delay: 1.0, type: "spring", stiffness: 360, damping: 18 }}
                      fill="hsl(37 64% 52%)"
                    />
                  </svg>
                </div>
              </SpotlightCard>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
