import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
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

const agents = [
  {
    id: 1,
    code: "01",
    name: "Brief Parser",
    node: "node_parse_brief",
    role: "Intent Extraction",
    description:
      "Converts plain-English campaign requests into structured JSON—extracting product name, core USP, demographic bonus offers, CTA link, tone, and inactive-customer policy.",
    inputs: ["Natural-language brief"],
    outputs: ["product_name", "usp", "special_offers", "cta_url"],
    icon: FileText,
    accent: "bg-navy text-cream",
    badge: "text-navy border-navy/20 bg-navy/[0.06]",
  },
  {
    id: 2,
    code: "02",
    name: "Segmentation Agent",
    node: "node_segment",
    role: "Cohort Allocation",
    description:
      "Reads the live cohort (5,000 customer records via API or bundled fallback), honors inactive-customer filtering rules, and constructs balanced A/B segments for fair testing.",
    inputs: ["parsed_brief", "customer_cohort"],
    outputs: ["segment_a (2,500)", "segment_b (2,500)", "cohort_size"],
    icon: Users,
    accent: "bg-teal text-cream",
    badge: "text-teal border-teal/20 bg-teal/[0.06]",
  },
  {
    id: 3,
    code: "03",
    name: "Strategy Planner",
    node: "node_strategy",
    role: "Experiment Design",
    description:
      "Synthesizes send timing, target focus, and hypothesis framing before copy generation so both email variants test meaningfully different positioning.",
    inputs: ["parsed_brief", "segments"],
    outputs: ["strategy_text", "test_hypothesis"],
    icon: Target,
    accent: "bg-forest text-cream",
    badge: "text-forest border-forest/20 bg-forest/[0.06]",
  },
  {
    id: 4,
    code: "04",
    name: "Content Generator",
    node: "node_generate_content",
    role: "Dual-Variant Drafting",
    description:
      "Produces two distinct email variants—Variant A (formal, institutional) and Variant B (warm, conversational)—weaving in special senior-citizen offers and feedback from prior rounds.",
    inputs: ["parsed_brief", "feedback?"],
    outputs: ["content_a", "content_b"],
    icon: PenTool,
    accent: "bg-gold text-navy",
    badge: "text-amber-800 border-gold/40 bg-gold/15",
  },
  {
    id: 5,
    code: "05",
    name: "HITL Approval Gate",
    node: "node_hitl_approval",
    role: "Governance Checkpoint",
    description:
      "Uses LangGraph interrupt() backed by persistent Postgres checkpoints to pause execution. Reviewers approve to schedule or reject with notes to regenerate copy cleanly.",
    inputs: ["content_a", "content_b", "segments"],
    outputs: ["hitl_decision", "reviewer_notes"],
    icon: ShieldCheck,
    accent: "bg-oxblood text-cream",
    badge: "text-oxblood border-oxblood/25 bg-oxblood/[0.07]",
  },
  {
    id: 6,
    code: "06",
    name: "Scheduler",
    node: "node_schedule",
    role: "OpenAPI Dispatch",
    description:
      "Dynamically discovers scheduling endpoints from the CampaignX OpenAPI spec at runtime (with persistent simulation fallback when the external host is offline).",
    inputs: ["approved_variants", "segments"],
    outputs: ["campaign_ids", "scheduled_time"],
    icon: Send,
    accent: "bg-navy text-cream",
    badge: "text-navy border-navy/20 bg-navy/[0.06]",
  },
  {
    id: 7,
    code: "07",
    name: "Monitor & Optimize",
    node: "node_optimize",
    role: "Closed-Loop Learning",
    description:
      "Computes weighted performance using score = (click × 0.7) + (open × 0.3), logs every round, regenerates the weaker variant, and loops automatically up to 3 iterations.",
    inputs: ["campaign_reports"],
    outputs: ["winner", "iteration_history", "revised_loser"],
    icon: BarChart3,
    accent: "bg-terracotta text-cream",
    badge: "text-terracotta border-terracotta/25 bg-terracotta/[0.08]",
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

  return (
    <section id="workflow" className="relative overflow-hidden border-b border-border bg-background py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 bg-hairline-grid-light opacity-70" />

      <div className="section-container relative z-10">
        {/* Section header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-border/80 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow-label text-oxblood">
              <span className="h-px w-6 bg-oxblood" />
              01 · Orchestration Graph
            </span>
            <h2 className="mt-4 text-3xl font-display font-bold tracking-tight text-foreground sm:text-5xl">
              Seven agents. One deterministic loop.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Select any node in the LangGraph pipeline below to inspect its exact role,
            runtime state inputs, and output contract.
          </p>
        </div>

        {/* Interactive Explorer */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left rail: clickable indexed step list */}
          <div className="space-y-1.5 lg:col-span-5">
            {agents.map((agent) => {
              const Icon = agent.icon;
              const isSelected = agent.id === selectedId;
              const isCompleted = completedSteps.includes(agent.id);

              return (
                <button
                  key={agent.id}
                  type="button"
                  onClick={() => setSelectedId(agent.id)}
                  onMouseEnter={() => setSelectedId(agent.id)}
                  className={`group relative flex w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-navy/20 bg-card shadow-[var(--shadow-elevated)]"
                      : "border-transparent bg-transparent hover:border-border hover:bg-card/60"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="workflow-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-y-2.5 left-0 w-[3px] rounded-r-full bg-gold"
                    />
                  )}

                  <span
                    className={`font-mono text-xs font-medium transition-colors ${
                      isSelected ? "text-gold" : "text-muted-foreground/70"
                    }`}
                  >
                    {agent.code}
                  </span>

                  <div
                    className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg transition-transform duration-200 ${agent.accent} ${
                      isSelected ? "scale-105 shadow-sm" : "opacity-85 group-hover:opacity-100"
                    }`}
                  >
                    {isCompleted ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-foreground">{agent.name}</p>
                    <p className="truncate font-mono text-[11px] text-muted-foreground">
                      {agent.role}
                    </p>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 flex-shrink-0 transition-all duration-200 ${
                      isSelected
                        ? "translate-x-0 text-gold opacity-100"
                        : "-translate-x-1 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-70"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right inspector panel */}
          <div className="lg:col-span-7">
            <div className="card-elevated sticky top-24 overflow-hidden border-border/90 p-0">
              <div className="h-1 w-full bg-gradient-to-r from-navy via-gold to-oxblood" />
              <div className="p-7 sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${current.badge}`}>
                        <span>Step {current.code} / 07</span>
                        <span>·</span>
                        <span>{current.role}</span>
                      </span>
                      <code className="rounded-md border border-border bg-secondary/70 px-2.5 py-1 font-mono text-[11px] text-foreground/80">
                        {current.node}()
                      </code>
                    </div>

                    <div className="mt-7 flex items-center gap-4">
                      <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl shadow-sm ${current.accent}`}>
                        <CurrentIcon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-display font-bold text-foreground sm:text-3xl">
                          {current.name}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">
                          LangGraph State Machine Node
                        </p>
                      </div>
                    </div>

                    <p className="mt-6 text-base leading-relaxed text-foreground/80">
                      {current.description}
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border/80 pt-7 sm:grid-cols-2">
                      <div className="rounded-xl border border-border/80 bg-background/80 p-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                          Consumes State
                        </span>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {current.inputs.map((inp) => (
                            <span
                              key={inp}
                              className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-xs text-foreground"
                            >
                              {inp}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-border/80 bg-background/80 p-4">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                          Emits Keys
                        </span>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {current.outputs.map((out) => (
                            <span
                              key={out}
                              className="rounded-md border border-gold/30 bg-gold/10 px-2.5 py-1 font-mono text-xs text-foreground"
                            >
                              {out}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Progress indicator bar across the 7 steps */}
                    <div className="mt-8 flex items-center gap-1.5">
                      {agents.map((a) => (
                        <button
                          key={a.id}
                          type="button"
                          aria-label={`Jump to step ${a.code}: ${a.name}`}
                          onClick={() => setSelectedId(a.id)}
                          className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                            a.id <= current.id ? "bg-navy" : "bg-border"
                          } ${a.id === current.id ? "!bg-gold" : ""}`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AgentWorkflow;
