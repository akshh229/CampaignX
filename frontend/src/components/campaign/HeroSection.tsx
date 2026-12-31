import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  GitBranch,
  PauseCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onGetStarted: () => void;
}

type StageId = "brief" | "split" | "review" | "score";

const STAGES: { id: StageId; code: string; label: string }[] = [
  { id: "brief", code: "01", label: "Brief" },
  { id: "split", code: "02", label: "Split" },
  { id: "review", code: "03", label: "Review" },
  { id: "score", code: "04", label: "Score" },
];

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  const [stage, setStage] = useState<StageId>("score");
  const [autoPlay, setAutoPlay] = useState(true);
  const [previewDecision, setPreviewDecision] = useState<"idle" | "approved" | "regen">("idle");

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setStage((prev) => {
        const idx = STAGES.findIndex((s) => s.id === prev);
        return STAGES[(idx + 1) % STAGES.length].id;
      });
    }, 4500);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  const handleSelectStage = (next: StageId) => {
    setAutoPlay(false);
    setStage(next);
    if (next !== "review") setPreviewDecision("idle");
  };

  return (
    <section className="relative overflow-hidden gradient-navy grain-overlay border-b border-sand/10">
      {/* Subtle architectural coordinate grid */}
      <div className="pointer-events-none absolute inset-0 bg-hairline-grid opacity-80" />

      {/* Top brass accent hairline */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />

      {/* Soft ambient radial illumination behind workbench */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.04, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute right-[-6rem] top-12 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-[110px]"
      />

      <div className="section-container relative z-10 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Editorial thesis */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/[0.08] px-3.5 py-1.5 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse-subtle" />
                <span className="eyebrow-label text-gold">
                  00 · Autonomous Campaign Desk
                </span>
              </div>

              <h1 className="text-[2.65rem] font-display font-bold leading-[1.03] tracking-[-0.025em] text-cream sm:text-6xl lg:text-[4.25rem]">
                Your campaigns run themselves.{" "}
                <span className="italic font-medium text-gold">
                  You sign off on the winner.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-sand/80 sm:text-lg">
                CampaignX replaces repetitive banking campaign ops with a deterministic
                7-agent LangGraph pipeline. From natural-language brief to A/B cohort
                delivery, human sign-off, and self-optimizing iterations.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Button
                variant="hero"
                size="lg"
                onClick={onGetStarted}
                className="group relative h-12 overflow-hidden rounded-lg bg-oxblood px-7 text-sm font-semibold tracking-wide text-cream shadow-[0_12px_28px_-10px_rgba(130,48,48,0.8)] ring-1 ring-cream/10 transition-all hover:bg-oxblood/90 hover:-translate-y-0.5"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Launch a Campaign
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById("workflow")?.scrollIntoView({ behavior: "smooth" })}
                className="group h-12 rounded-lg border-sand/25 bg-transparent px-6 text-sm font-medium text-cream hover:border-gold/50 hover:bg-sand/10 hover:text-cream"
              >
                See How It Works
                <ArrowDown className="h-4 w-4 text-gold transition-transform duration-200 group-hover:translate-y-0.5" />
              </Button>
            </motion.div>

            {/* Quiet institutional proof bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.28 }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-sand/15 pt-6 sm:gap-6"
            >
              <div>
                <p className="text-mono-num whitespace-nowrap text-lg font-semibold text-cream sm:text-2xl">5,000</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sand/55">
                  Cohort Records
                </p>
              </div>
              <div className="border-l border-sand/15 pl-4 sm:pl-6">
                <p className="text-mono-num whitespace-nowrap text-lg font-semibold text-cream sm:text-2xl">07</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sand/55">
                  Graph Agents
                </p>
              </div>
              <div className="border-l border-sand/15 pl-4 sm:pl-6">
                <p className="text-mono-num whitespace-nowrap text-lg font-semibold text-gold sm:text-2xl">70 / 30</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sand/55">
                  Click / Open Weight
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right column: Interactive CampaignX Workbench Preview */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            <div className="dark-panel overflow-hidden rounded-2xl border border-sand/15">
              {/* Terminal chrome bar */}
              <div className="flex items-center justify-between border-b border-sand/10 bg-navy/70 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-oxblood/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gold/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-forest/80" />
                  <span className="ml-2 font-mono text-[11px] tracking-wider text-sand/65">
                    XDEPOSIT · LIVE LOOP
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/40 bg-forest/20 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse-subtle" />
                  PREVIEW
                </span>
              </div>

              {/* Interactive Stage Tabs */}
              <div className="grid grid-cols-4 border-b border-sand/10 bg-navy/40">
                {STAGES.map((item) => {
                  const active = stage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectStage(item.id)}
                      className={`relative px-2 py-2.5 text-center transition-colors ${
                        active ? "text-cream" : "text-sand/45 hover:text-sand/80"
                      }`}
                    >
                      <span className="block font-mono text-[10px] tracking-widest opacity-70">
                        {item.code}
                      </span>
                      <span className="block text-[11px] font-medium mt-0.5">
                        {item.label}
                      </span>
                      {active && (
                        <motion.span
                          layoutId="hero-stage-underline"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-gold"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Stage Content */}
              <div className="min-h-[268px] p-5">
                <AnimatePresence mode="wait">
                  {stage === "brief" && (
                    <motion.div
                      key="brief"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                          <Sparkles className="h-3 w-3" />
                          Parsed Brief Output
                        </span>
                        <span className="font-mono text-[10px] text-sand/45">node: parse_brief</span>
                      </div>
                      <p className="rounded-lg border border-sand/10 bg-navy/60 p-3.5 text-xs leading-relaxed text-sand/80 italic">
                        “Launch XDeposit with 1% higher returns and an additional 0.25% bonus for female senior citizens. Include inactive customers.”
                      </p>
                      <div className="grid grid-cols-2 gap-2.5 text-xs">
                        {[
                          ["Product", "XDeposit"],
                          ["Tone", "Formal + Friendly"],
                          ["Sr. Female", "+0.25% bonus"],
                          ["Inactive", "Included"],
                        ].map(([k, v]) => (
                          <div
                            key={k}
                            className="rounded-lg border border-sand/10 bg-sand/[0.04] px-3 py-2"
                          >
                            <span className="block font-mono text-[9px] uppercase tracking-wider text-sand/45">
                              {k}
                            </span>
                            <span className="mt-0.5 block font-medium text-cream">{v}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {stage === "split" && (
                    <motion.div
                      key="split"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                          <Users className="h-3 w-3" />
                          Cohort Segmentation
                        </span>
                        <span className="font-mono text-[10px] text-sand/45">5,000 rows</span>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-sand/70">Active A/B Allocation</span>
                          <span className="text-mono-num text-xs font-medium text-cream">100.0%</span>
                        </div>
                        <div className="flex h-3 w-full overflow-hidden rounded-full bg-sand/10">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "50%" }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-teal to-emerald-500/80"
                          />
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "50%" }}
                            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-gold/80 to-gold"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-teal/40 bg-teal/15 p-3.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-200/85">
                            Segment A
                          </span>
                          <p className="text-mono-num mt-1 text-2xl font-semibold text-cream">2,500</p>
                          <p className="mt-1 text-[11px] text-sand/65">Professional · Formal</p>
                        </div>
                        <div className="rounded-xl border border-gold/35 bg-gold/10 p-3.5">
                          <span className="font-mono text-[10px] uppercase tracking-wider text-gold">
                            Segment B
                          </span>
                          <p className="text-mono-num mt-1 text-2xl font-semibold text-cream">2,500</p>
                          <p className="mt-1 text-[11px] text-sand/65">Conversational · Warm</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 rounded-lg border border-sand/10 bg-sand/[0.04] px-3 py-2 font-mono text-[11px] text-sand/70">
                        <GitBranch className="h-3.5 w-3.5 text-gold" />
                        Checkpoint saved to Postgres (customers slimmed)
                      </div>
                    </motion.div>
                  )}

                  {stage === "review" && (
                    <motion.div
                      key="review"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                          <PauseCircle className="h-3.5 w-3.5" />
                          LangGraph Interrupt Gate
                        </span>
                        <span className="rounded-full border border-gold/35 bg-gold/15 px-2 py-0.5 font-mono text-[10px] text-gold">
                          AWAITING
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        <div className="rounded-lg border border-sand/15 bg-navy/60 p-3">
                          <span className="font-mono text-[10px] text-sand/50">VARIANT A · SUBJECT</span>
                          <p className="mt-1 text-xs font-medium text-cream">
                            Secure Higher Returns With XDeposit
                          </p>
                        </div>
                        <div className="rounded-lg border border-sand/15 bg-navy/60 p-3">
                          <span className="font-mono text-[10px] text-sand/50">VARIANT B · SUBJECT</span>
                          <p className="mt-1 text-xs font-medium text-cream">
                            Meet XDeposit: Better Returns, Less Guesswork
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => setPreviewDecision("regen")}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-sand/20 bg-sand/[0.06] px-3 py-2 text-xs font-medium text-sand transition-colors hover:bg-oxblood/30 hover:border-oxblood/50 hover:text-cream"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                          Regenerate
                        </button>
                        <button
                          type="button"
                          onClick={() => setPreviewDecision("approved")}
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-forest px-3 py-2 text-xs font-semibold text-cream shadow-sm transition-colors hover:bg-forest/90"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Approve Run
                        </button>
                      </div>

                      {previewDecision !== "idle" && (
                        <motion.p
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`rounded-md px-3 py-1.5 font-mono text-[11px] ${
                            previewDecision === "approved"
                              ? "bg-forest/25 text-emerald-200 border border-forest/40"
                              : "bg-gold/15 text-gold border border-gold/30"
                          }`}
                        >
                          {previewDecision === "approved"
                            ? "Resumed graph via Command(resume='approved') → Scheduler"
                            : "Looped back to Content Generator with reviewer notes"}
                        </motion.p>
                      )}
                    </motion.div>
                  )}

                  {stage === "score" && (
                    <motion.div
                      key="score"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                          <Trophy className="h-3.5 w-3.5" />
                          Iteration 3 / 3 · Winner Selected
                        </span>
                        <span className="font-mono text-[10px] text-emerald-300">DONE</span>
                      </div>

                      {/* Variant A Winner */}
                      <div className="rounded-xl border border-gold/45 bg-gold/[0.08] p-3.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-cream">Variant A</span>
                            <span className="rounded-full bg-gold px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-navy">
                              Winner
                            </span>
                          </div>
                          <span className="text-mono-num text-base font-semibold text-gold">0.137</span>
                        </div>
                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-navy/60">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "86%" }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-gradient-to-r from-gold/80 to-amber-300"
                          />
                        </div>
                        <div className="mt-2 flex justify-between font-mono text-[10px] text-sand/70">
                          <span>Open 24.4%</span>
                          <span>Click 9.2%</span>
                        </div>
                      </div>

                      {/* Variant B Runner-up */}
                      <div className="rounded-xl border border-sand/15 bg-sand/[0.03] p-3.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-sand/85">Variant B</span>
                          <span className="text-mono-num text-base font-semibold text-sand/80">0.129</span>
                        </div>
                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-navy/60">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "78%" }}
                            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                            className="h-full rounded-full bg-sand/40"
                          />
                        </div>
                        <div className="mt-2 flex justify-between font-mono text-[10px] text-sand/55">
                          <span>Open 21.5%</span>
                          <span>Click 9.2%</span>
                        </div>
                      </div>

                      <p className="font-mono text-[10px] text-sand/50 text-center">
                        score = (click_rate × 0.7) + (open_rate × 0.3)
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Editorial floating verification tag */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.45 }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-navy/95 px-3.5 py-1.5 shadow-[0_14px_32px_-10px_rgba(0,0,0,0.65)] backdrop-blur-md lg:absolute lg:-bottom-6 lg:-left-4 lg:mt-0"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
              <span className="font-mono text-[10px] tracking-wide text-sand/85">
                Postgres Checkpointer · Zero Lost Approvals
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
