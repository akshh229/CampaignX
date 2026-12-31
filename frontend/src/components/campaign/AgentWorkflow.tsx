import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  FileText,
  PenTool,
  Send,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { MOTION_EASE, RevealBlock } from "./MotionPrimitives";

const agents = [
  {
    id: 1,
    code: "01",
    name: "Brief Parser",
    short: "Parse",
    node: "node_parse_brief",
    role: "Intent Extraction",
    description:
      "Converts plain-English campaign requests into typed state. Extracts product name, core USP, bonus rate offers, CTA link, tone, and inactive-customer policy.",
    inputs: ["Natural-language brief"],
    outputs: ["product_name", "usp", "special_offers", "cta_url"],
    previewTitle: "state.parsed_brief",
    preview: [
      "{",
      '  "product_name": "XDeposit",',
      '  "usp": "+1.00% higher returns vs peers",',
      '  "special_offers": "+0.25% female senior bonus",',
      '  "include_inactive": true,',
      '  "tone": "professional"',
      "}",
    ],
    icon: FileText,
    color: "from-navy to-navy-soft",
  },
  {
    id: 2,
    code: "02",
    name: "Segmentation Agent",
    short: "Segment",
    node: "node_segment",
    role: "Cohort Allocation",
    description:
      "Loads 5,000 customer records via OpenAPI or bundled CSV fallback, applies brief eligibility filters, and emits balanced A/B splits before slimming state.",
    inputs: ["parsed_brief", "customer_cohort"],
    outputs: ["segment_a (2,500)", "segment_b (2,500)", "cohort_size"],
    previewTitle: "state.segments",
    preview: [
      "{",
      '  "cohort_size": 5000,',
      '  "strategy": "50/50 stratified A/B split",',
      '  "segment_a_count": 2500,',
      '  "segment_b_count": 2500,',
      '  "customers_pruned_for_checkpoint": true',
      "}",
    ],
    icon: Users,
    color: "from-teal to-emerald-700",
  },
  {
    id: 3,
    code: "03",
    name: "Strategy Planner",
    short: "Plan",
    node: "node_strategy",
    role: "Experiment Design",
    description:
      "Sets send window, audience focus, and test hypothesis so Variant A and Variant B measure distinct positioning instead of minor wording swaps.",
    inputs: ["parsed_brief", "segments"],
    outputs: ["strategy_text", "test_hypothesis"],
    previewTitle: "state.strategy",
    preview: [
      "{",
      '  "objective": "0.7 * click_rate + 0.3 * open_rate",',
      '  "variant_a_angle": "Institutional trust & yield",',
      '  "variant_b_angle": "Direct savings clarity",',
      '  "max_optimization_rounds": 3',
      "}",
    ],
    icon: Target,
    color: "from-forest to-emerald-800",
  },
  {
    id: 4,
    code: "04",
    name: "Content Generator",
    short: "Draft",
    node: "node_generate_content",
    role: "Dual-Variant Copy",
    description:
      "Drafts two complete email proofs: formal institutional copy and warm conversational copy. Injects bonus offers and prior-round feedback automatically.",
    inputs: ["parsed_brief", "feedback?"],
    outputs: ["content_a", "content_b"],
    previewTitle: "state.content_a / b",
    preview: [
      "{",
      '  "variant_a": "Secure Higher Returns With XDeposit",',
      '  "variant_b": "Meet XDeposit: Better Returns, Less Guesswork",',
      '  "cta_verified": true,',
      '  "bonus_offer_included": true',
      "}",
    ],
    icon: PenTool,
    color: "from-amber-600 to-gold",
  },
  {
    id: 5,
    code: "05",
    name: "HITL Approval Gate",
    short: "Approve",
    node: "node_hitl_approval",
    role: "Governance Checkpoint",
    description:
      "Halts execution with LangGraph interrupt() persisted in Supabase Postgres. Nothing ships until a reviewer approves or requests regeneration with notes.",
    inputs: ["content_a", "content_b", "segments"],
    outputs: ["hitl_decision", "reviewer_notes"],
    previewTitle: "checkpoint.interrupt",
    preview: [
      "{",
      '  "status": "awaiting_approval",',
      '  "checkpoint_store": "supabase_postgres",',
      '  "resume_command": "Command(resume=\'approved\')",',
      '  "audit_logged": true',
      "}",
    ],
    icon: ShieldCheck,
    color: "from-oxblood to-rose-900",
  },
  {
    id: 6,
    code: "06",
    name: "Scheduler",
    short: "Dispatch",
    node: "node_schedule",
    role: "OpenAPI Dispatch",
    description:
      "Reads the upstream OpenAPI schema at runtime to build scheduling tool calls. Switches cleanly to local DB simulation when the remote sandbox host is offline.",
    inputs: ["approved_variants", "segments"],
    outputs: ["campaign_ids", "scheduled_time"],
    previewTitle: "dispatch.receipt",
    preview: [
      "{",
      '  "endpoint": "POST /campaigns/schedule",',
      '  "campaign_id_a": "CMP-2027-01A",',
      '  "campaign_id_b": "CMP-2027-01B",',
      '  "mode": "openapi_or_db_fallback"',
      "}",
    ],
    icon: Send,
    color: "from-navy to-slate-800",
  },
  {
    id: 7,
    code: "07",
    name: "Monitor & Optimize",
    short: "Optimize",
    node: "node_optimize",
    role: "Closed-Loop Learning",
    description:
      "Scores open and click rates with (click × 0.7) + (open × 0.3), keeps the leader, rewrites the weaker variant, and loops up to 3 rounds.",
    inputs: ["campaign_reports"],
    outputs: ["winner", "iteration_history", "revised_loser"],
    previewTitle: "round_03.metrics",
    preview: [
      "{",
      '  "variant_a": { "open": "24.4%", "click": "9.2%", "score": 0.137 },',
      '  "variant_b": { "open": "21.5%", "click": "9.2%", "score": 0.129 },',
      '  "winner": "A",',
      '  "status": "done"',
      "}",
    ],
    icon: BarChart3,
    color: "from-terracotta to-amber-700",
  },
];

interface AgentWorkflowProps {
  activeStep?: number;
  completedSteps?: number[];
}

const AgentWorkflow = ({ activeStep, completedSteps = [] }: AgentWorkflowProps) => {
  const [selectedId, setSelectedId] = useState<number>(activeStep || 1);
  const current = agents.find((a) => a.id === selectedId) || agents[0];
  const CurrentIcon = current.icon;

  const goPrev = () => setSelectedId((id) => (id === 1 ? agents.length : id - 1));
  const goNext = () => setSelectedId((id) => (id === agents.length ? 1 : id + 1));

  return (
    <section
      id="workflow"
      className="relative scroll-mt-24 overflow-hidden border-b border-border bg-background py-24 lg:py-32"
    >
      {/* Topographic background contours */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-0 h-full w-[760px] opacity-[0.045]"
        viewBox="0 0 800 900"
        fill="none"
      >
        <path d="M-40 160 C 180 80, 260 320, 480 220 S 740 40, 860 180" stroke="#0F172A" strokeWidth="1.2" />
        <path d="M-40 240 C 190 160, 280 410, 500 300 S 760 130, 880 270" stroke="#0F172A" strokeWidth="1" />
        <path d="M-40 320 C 200 240, 300 490, 520 380 S 780 220, 900 360" stroke="#0F172A" strokeWidth="0.9" />
        <path d="M-40 420 C 210 340, 320 580, 540 470 S 790 320, 900 450" stroke="#C8923A" strokeWidth="1" />
        <path d="M-40 520 C 220 450, 340 670, 560 560 S 810 420, 900 540" stroke="#0F172A" strokeWidth="0.9" />
      </svg>

      <div className="pointer-events-none absolute right-[-120px] top-16 h-[420px] w-[420px] rounded-full bg-gold/[0.08] blur-[110px]" />

      <div className="section-container relative z-10">
        <RevealBlock>
          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-label rounded-full border border-foreground/10 bg-card px-3 py-1 text-foreground/75">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                01 · Orchestration Graph
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-foreground sm:text-5xl">
                Seven nodes. One repeatable graph.
              </h2>
            </div>
            <p className="max-w-md font-body text-sm leading-relaxed text-muted-foreground sm:text-base">
              Select any stage along the rail to inspect the exact state keys it reads, updates, and persists.
            </p>
          </div>
        </RevealBlock>

        {/* Horizontal connected topology rail */}
        <RevealBlock delay={0.08}>
          <div className="mb-10 overflow-x-auto pb-2">
            <div className="relative flex min-w-[700px] items-center justify-between gap-2 rounded-2xl border border-border/80 bg-card/85 p-3 shadow-sm">
              <div className="pointer-events-none absolute inset-x-10 top-1/2 h-px -translate-y-1/2 bg-border" />
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute left-10 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-gradient-to-r from-navy via-gold to-gold"
                animate={{
                  width: `${((current.id - 1) / (agents.length - 1)) * 88}%`,
                }}
                transition={{ duration: 0.5, ease: MOTION_EASE }}
              />

              {agents.map((agent) => {
                const Icon = agent.icon;
                const isSelected = agent.id === selectedId;
                const isPassed = agent.id < selectedId || completedSteps.includes(agent.id);

                return (
                  <motion.button
                    key={agent.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setSelectedId(agent.id)}
                    className="group relative z-10 flex flex-col items-center gap-2 rounded-xl px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <div
                      className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 ${
                        isSelected
                          ? `border-gold/60 bg-gradient-to-br ${agent.color} text-cream shadow-[0_12px_24px_-8px_rgba(15,23,42,0.4)] scale-110`
                          : isPassed
                            ? "border-navy/25 bg-navy text-cream"
                            : "border-border bg-card text-muted-foreground group-hover:border-foreground/30 group-hover:text-foreground"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="workflow-active-halo"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="pointer-events-none absolute -inset-1 rounded-[14px] ring-2 ring-gold/40"
                        />
                      )}
                      {isPassed && !isSelected ? (
                        <Check className="h-4 w-4" strokeWidth={2} />
                      ) : (
                        <Icon className="h-4 w-4" strokeWidth={1.7} />
                      )}
                    </div>
                    <div className="text-center">
                      <span
                        className={`block font-mono text-[9.5px] ${
                          isSelected ? "font-semibold text-gold" : "text-muted-foreground"
                        }`}
                      >
                        {agent.code}
                      </span>
                      <span
                        className={`block text-xs font-medium transition-colors ${
                          isSelected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {agent.short}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </RevealBlock>

        {/* Double-Bezel Split Inspector */}
        <RevealBlock delay={0.14}>
          <div className="bezel-outer">
            <SpotlightCard className="bezel-inner overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="p-7 sm:p-10 lg:col-span-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE }}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-gold/35 bg-gold/10 px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-wider text-foreground">
                          Step {current.code} / 07 · {current.role}
                        </span>
                        <code className="rounded-md bg-secondary px-2.5 py-1 font-mono text-[11px] text-foreground/80">
                          {current.node}()
                        </code>
                      </div>

                      <div className="mt-7 flex items-center gap-4">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-cream shadow-md ${current.color}`}
                        >
                          <CurrentIcon className="h-6 w-6" strokeWidth={1.7} />
                        </div>
                        <div>
                          <h3 className="font-display text-3xl font-bold tracking-tight text-foreground">
                            {current.name}
                          </h3>
                          <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                            LangGraph State Node
                          </p>
                        </div>
                      </div>

                      <p className="mt-6 max-w-xl font-body text-[15px] leading-relaxed text-foreground/80">
                        {current.description}
                      </p>

                      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border border-border/80 bg-background/80 p-4">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                            Reads State
                          </span>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {current.inputs.map((inp) => (
                              <span
                                key={inp}
                                className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground"
                              >
                                {inp}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="rounded-xl border border-gold/25 bg-gold/[0.06] p-4">
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                            Emits Keys
                          </span>
                          <div className="mt-2.5 flex flex-wrap gap-1.5">
                            {current.outputs.map((out) => (
                              <span
                                key={out}
                                className="rounded-md border border-gold/35 bg-card px-2.5 py-1 font-mono text-[11px] text-foreground"
                              >
                                {out}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-8 flex items-center justify-between border-t border-border/80 pt-6">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Node {current.code} of 07
                    </span>
                    <div className="flex items-center gap-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={goPrev}
                        aria-label="Previous agent node"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-foreground/30 hover:bg-secondary"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={goNext}
                        aria-label="Next agent node"
                        className="inline-flex h-9 items-center gap-1.5 rounded-full bg-navy px-4 text-xs font-semibold text-cream transition-colors hover:bg-navy-soft"
                      >
                        <span>Next</span>
                        <ArrowRight className="h-3.5 w-3.5 text-gold" />
                      </motion.button>
                    </div>
                  </div>
                </div>

                {/* Line-staggered JSON state console */}
                <div className="flex flex-col justify-between bg-[#0B101C] p-6 text-sand sm:p-8 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-gold" />
                        <span className="font-mono text-[11px] tracking-wide text-sand/85">
                          {current.previewTitle}
                        </span>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-sand/55">
                        State JSON
                      </span>
                    </div>

                    <div className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-black/35 p-4 font-mono text-[12px] leading-relaxed text-emerald-200/90">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={current.id}
                          initial="hidden"
                          animate="show"
                          exit="hidden"
                          variants={{
                            hidden: { opacity: 0 },
                            show: {
                              opacity: 1,
                              transition: { staggerChildren: 0.045 },
                            },
                          }}
                        >
                          {current.preview.map((line, idx) => (
                            <motion.div
                              key={`${current.id}-${idx}`}
                              variants={{
                                hidden: { opacity: 0, x: -6 },
                                show: { opacity: 1, x: 0, transition: { duration: 0.2 } },
                              }}
                              className="whitespace-pre"
                            >
                              {line}
                            </motion.div>
                          ))}
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10.5px] text-sand/55">
                    <span>Store: Supabase Postgres</span>
                    <span className="text-gold">Checkpointed</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

export default AgentWorkflow;
