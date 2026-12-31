import { memo, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, RefreshCw, ShieldCheck, UserCheck, Workflow } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { AnimatedCounter, MOTION_EASE, MagneticButton, RevealBlock } from "./MotionPrimitives";

interface FeatureHighlightsProps {
  onGetStarted?: () => void;
}

const ENDPOINTS = [
  { method: "GET", path: "/customers", fn: "get_customer_cohort()", ms: "42ms" },
  { method: "POST", path: "/campaigns/schedule", fn: "schedule_campaign()", ms: "88ms" },
  { method: "GET", path: "/campaigns/{id}/report", fn: "get_campaign_report()", ms: "54ms" },
];

const OpenAPIScanner = memo(() => {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ENDPOINTS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mt-6 space-y-2 rounded-2xl border border-white/10 bg-black/35 p-4 font-mono text-xs">
      {ENDPOINTS.map((ep, i) => {
        const active = i === activeIdx;
        return (
          <div
            key={ep.path}
            className="relative flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5"
          >
            {active && (
              <motion.span
                layoutId="openapi-active-row"
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className="pointer-events-none absolute inset-0 rounded-xl border border-gold/45 bg-gold/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              />
            )}
            <div className={`relative z-10 flex min-w-0 items-center gap-2.5 transition-colors ${active ? "text-cream" : "text-sand/55"}`}>
              <span
                className={`rounded px-1.5 py-0.5 text-[9.5px] font-semibold ${
                  ep.method === "POST"
                    ? "bg-amber-400/20 text-amber-300"
                    : "bg-emerald-400/20 text-emerald-300"
                }`}
              >
                {ep.method}
              </span>
              <span className="truncate">{ep.path}</span>
            </div>
            <div className="relative z-10 hidden shrink-0 items-center gap-3 sm:flex">
              <span className="text-[11px] text-sand/45">-&gt; {ep.fn}</span>
              <span className={`text-mono-num text-[10px] ${active ? "text-emerald-300" : "text-sand/40"}`}>
                {ep.ms}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
});
OpenAPIScanner.displayName = "OpenAPIScanner";

const InterruptTicker = memo(() => {
  const [resumed, setResumed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setResumed((v) => !v);
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="mt-6 space-y-2.5">
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-4 py-3 font-mono text-[11px]">
        <span className="text-sand/70">state: content_ready</span>
        <motion.span
          key={resumed ? "resumed" : "paused"}
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 380, damping: 20 }}
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] ${
            resumed
              ? "border-emerald-400/35 bg-emerald-400/15 text-emerald-300"
              : "border-gold/35 bg-gold/15 text-gold"
          }`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${resumed ? "bg-emerald-400" : "bg-gold"}`} />
          {resumed ? "RESUMED" : "PAUSED"}
        </motion.span>
      </div>
      <div className="flex items-center justify-between px-1 font-mono text-[10px] text-sand/45">
        <span>checkpoint: chk_9f3a -&gt; chk_9f4b</span>
        <span>Supabase RLS</span>
      </div>
    </div>
  );
});
InterruptTicker.displayName = "InterruptTicker";

const CohortRulesStack = memo(() => {
  const [hovered, setHovered] = useState(false);
  const [rules, setRules] = useState([
    { id: "r1", label: "Female · 60+", badge: "+0.25% bonus", accent: "gold" },
    { id: "r2", label: "Inactive Accounts", badge: "Included", accent: "teal" },
    { id: "r3", label: "Core Deposit Tier", badge: "+1.00% vs peers", accent: "emerald" },
  ]);

  useEffect(() => {
    if (hovered) return;
    const id = window.setInterval(() => {
      setRules((prev) => [prev[prev.length - 1], ...prev.slice(0, -1)]);
    }, 2800);
    return () => window.clearInterval(id);
  }, [hovered]);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="mt-6 space-y-2"
    >
      {rules.map((rule, idx) => (
        <motion.div
          key={rule.id}
          layout
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 font-mono text-[11px] ${
            idx === 0
              ? "border-gold/40 bg-gold/10 text-cream"
              : "border-white/10 bg-white/[0.03] text-sand/70"
          }`}
        >
          <span>{rule.label}</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] ${
              rule.accent === "gold"
                ? "bg-gold/20 text-gold"
                : rule.accent === "teal"
                  ? "bg-teal/30 text-emerald-200"
                  : "bg-emerald-400/15 text-emerald-300"
            }`}
          >
            {rule.badge}
          </span>
        </motion.div>
      ))}
    </div>
  );
});
CohortRulesStack.displayName = "CohortRulesStack";

const FeatureHighlights = ({ onGetStarted }: FeatureHighlightsProps) => {
  return (
    <section
      id="architecture-section"
      className="relative overflow-hidden gradient-obsidian py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-hairline-grid opacity-55" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-teal/[0.12] blur-[120px] animate-aurora-drift" />
      <div
        className="pointer-events-none absolute -right-24 bottom-12 h-[420px] w-[420px] rounded-full bg-gold/[0.1] blur-[120px] animate-aurora-drift"
        style={{ animationDelay: "-8s" }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-[30%] h-px overflow-hidden bg-white/[0.04]">
        <div className="h-full w-1/4 bg-gradient-to-r from-transparent via-gold/40 to-transparent animate-signal-beam" />
      </div>

      <div className="section-container relative z-10">
        <RevealBlock>
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-label rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                03 · Under The Hood
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-cream sm:text-5xl">
                Four systems under the hood.
              </h2>
            </div>
            <p className="max-w-md font-body text-sm leading-relaxed text-sand/70 sm:text-base">
              Runtime OpenAPI discovery, durable Postgres pause states, cohort rules, and click-weighted scoring.
            </p>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <RevealBlock delay={0.05} className="lg:col-span-7">
            <div className="bezel-outer-dark h-full transition-transform duration-300 hover:-translate-y-1">
              <SpotlightCard variant="dark" className="bezel-inner-dark h-full p-7 sm:p-8">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/30">
                    <Workflow className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-cream">
                      Dynamic OpenAPI Tool Calling
                    </h3>
                    <p className="font-mono text-[11px] text-sand/50">tools/dynamic_tools.py</p>
                  </div>
                </div>
                <p className="mt-4 max-w-xl font-body text-sm leading-relaxed text-sand/70">
                  Reads the upstream OpenAPI schema at runtime to generate typed tool calls. Falls back to the bundled 5,000-customer cohort if the API host is unreachable.
                </p>
                <OpenAPIScanner />
              </SpotlightCard>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.12} className="lg:col-span-5">
            <div className="bezel-outer-dark h-full transition-transform duration-300 hover:-translate-y-1">
              <SpotlightCard
                variant="dark"
                className="bezel-inner-dark flex h-full flex-col justify-between p-7 sm:p-8"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-oxblood/25 text-rose-200 ring-1 ring-oxblood/45">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-cream">
                    LangGraph Interrupt Gate
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-sand/70">
                    Stateful pause and resume backed by Supabase Postgres. Survives serverless cold starts across deployments.
                  </p>
                </div>
                <InterruptTicker />
              </SpotlightCard>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.18} className="lg:col-span-5">
            <div className="bezel-outer-dark h-full transition-transform duration-300 hover:-translate-y-1">
              <SpotlightCard
                variant="dark"
                className="bezel-inner-dark flex h-full flex-col justify-between p-7 sm:p-8"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/25 text-emerald-200 ring-1 ring-teal/45">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-cream">
                    Demographic Rules
                  </h3>
                  <p className="mt-3 font-body text-sm leading-relaxed text-sand/70">
                    Applies bonus rate copy and inactive-account filters parsed straight from each campaign brief. Hover to pause ordering.
                  </p>
                </div>
                <CohortRulesStack />
              </SpotlightCard>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.24} className="lg:col-span-7">
            <div className="bezel-outer-dark h-full transition-transform duration-300 hover:-translate-y-1">
              <SpotlightCard variant="dark" className="bezel-inner-dark h-full p-7 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/25 text-emerald-300 ring-1 ring-forest/45">
                      <RefreshCw className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-cream">
                        A/B Optimization Loop
                      </h3>
                      <p className="font-mono text-[11px] text-sand/50">
                        3 rounds max · 70/30 click-weighted
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-[10.5px] font-medium text-emerald-300">
                    +<AnimatedCounter to={20.2} decimals={1} suffix="%" /> lift
                  </span>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-black/35 p-5">
                  <svg viewBox="0 0 480 140" className="h-32 w-full" aria-hidden="true">
                    <defs>
                      <linearGradient id="bento-gold-area" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
                        <stop stopColor="hsl(37 64% 52% / 0.28)" />
                        <stop offset="1" stopColor="hsl(37 64% 52% / 0)" />
                      </linearGradient>
                    </defs>
                    {[25, 62, 100].map((y) => (
                      <line key={y} x1="20" y1={y} x2="460" y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />
                    ))}
                    <motion.path
                      initial={{ pathLength: 0, opacity: 0.3 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 1.1, ease: MOTION_EASE }}
                      d="M 40 82 C 150 76, 250 66, 440 58"
                      fill="none"
                      stroke="rgba(226, 219, 204, 0.4)"
                      strokeWidth="2"
                      strokeDasharray="5 5"
                    />
                    <motion.path
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.9, delay: 0.3 }}
                      d="M 40 108 C 160 102, 260 66, 440 24 L 440 120 L 40 120 Z"
                      fill="url(#bento-gold-area)"
                    />
                    <motion.path
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 1.25, ease: MOTION_EASE }}
                      d="M 40 108 C 160 102, 260 66, 440 24"
                      fill="none"
                      stroke="hsl(37 64% 55%)"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <motion.circle
                      cx="40"
                      cy="108"
                      r="4"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ delay: 0.1, type: "spring" }}
                      fill="#0B101C"
                      stroke="hsl(37 64% 55%)"
                      strokeWidth="2"
                    />
                    <motion.circle
                      cx="240"
                      cy="68"
                      r="4"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ delay: 0.65, type: "spring" }}
                      fill="#0B101C"
                      stroke="hsl(37 64% 55%)"
                      strokeWidth="2"
                    />
                    <motion.circle
                      cx="440"
                      cy="24"
                      r="6"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ delay: 1.15, type: "spring", stiffness: 320, damping: 16 }}
                      fill="hsl(37 64% 55%)"
                    />

                    <text x="40" y="135" fill="rgba(226,219,204,0.5)" fontSize="10" fontFamily="JetBrains Mono">R1 · 0.114</text>
                    <text x="210" y="135" fill="rgba(226,219,204,0.5)" fontSize="10" fontFamily="JetBrains Mono">R2 · 0.129</text>
                    <text x="378" y="135" fill="hsl(37 64% 62%)" fontSize="10" fontFamily="JetBrains Mono" fontWeight="600">R3 · 0.137</text>
                  </svg>
                </div>
              </SpotlightCard>
            </div>
          </RevealBlock>
        </div>

        <RevealBlock delay={0.1} className="mt-14">
          <div className="bezel-outer-dark">
            <div className="bezel-inner-dark relative flex flex-col items-start justify-between gap-6 overflow-hidden px-7 py-9 sm:flex-row sm:items-center sm:px-10 sm:py-11">
              <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-gold/15 blur-3xl" />
              <div className="relative z-10">
                <span className="eyebrow-label text-gold">Try a real brief</span>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-cream sm:text-3xl">
                  Run the 5,000-customer XDeposit workflow.
                </h3>
              </div>
              {onGetStarted && (
                <MagneticButton>
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="group relative z-10 inline-flex shrink-0 items-center gap-3 rounded-full bg-gold py-2 pl-6 pr-2 text-sm font-semibold text-navy shadow-[0_18px_36px_-14px_rgba(200,146,58,0.5)] transition-colors duration-200 hover:bg-amber-400 active:scale-[0.98]"
                  >
                    <span>Open Workspace</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </button>
                </MagneticButton>
              )}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

export default FeatureHighlights;
