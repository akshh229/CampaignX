import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  FileCode2,
  GitBranch,
  PauseCircle,
  RefreshCw,
  ShieldCheck,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
import { AnimatedCounter, MOTION_EASE, MagneticButton } from "./MotionPrimitives";

interface HeroSectionProps {
  onGetStarted: () => void;
}

type StageId = "brief" | "split" | "review" | "score";

const STAGES: { id: StageId; step: string; label: string }[] = [
  { id: "brief", step: "01", label: "Brief" },
  { id: "split", step: "02", label: "Split" },
  { id: "review", step: "03", label: "Review" },
  { id: "score", step: "04", label: "Score" },
];

const STAGE_DURATION_MS = 4500;

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [stage, setStage] = useState<StageId>("brief");
  const [paused, setPaused] = useState(false);
  const [previewDecision, setPreviewDecision] = useState<"idle" | "approved" | "regen">("idle");

  // Scroll-linked parallax depth layers
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const ringsY = useTransform(scrollYProgress, [0, 1], [0, 88]);
  const ringsRotate = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const workbenchY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  // Cursor spotlight via motion values (zero React re-renders)
  const mouseX = useMotionValue(960);
  const mouseY = useMotionValue(380);
  const spotlight = useMotionTemplate`radial-gradient(620px circle at ${mouseX}px ${mouseY}px, hsl(37 64% 52% / 0.13), transparent 65%)`;

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    },
    [mouseX, mouseY],
  );

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setStage((current) => {
        const idx = STAGES.findIndex((s) => s.id === current);
        return STAGES[(idx + 1) % STAGES.length].id;
      });
      setPreviewDecision("idle");
    }, STAGE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleSelectStage = (id: StageId) => {
    setPaused(true);
    setStage(id);
    setPreviewDecision("idle");
  };

  return (
    <section
      ref={sectionRef}
      id="hero-section"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100dvh] items-center overflow-hidden gradient-obsidian"
    >
      {/* Dot matrix fading downward */}
      <div
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-70"
        style={{ maskImage: "linear-gradient(to bottom, black 25%, transparent 95%)" }}
      />

      {/* Ambient drifting light fields */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full bg-gold/[0.11] blur-[120px] animate-aurora-drift" />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-[460px] w-[460px] rounded-full bg-teal/[0.16] blur-[120px] animate-aurora-drift"
        style={{ animationDelay: "-6s" }}
      />

      {/* Parallax SVG orbital geometry */}
      <motion.div
        style={{ y: ringsY, rotate: ringsRotate }}
        className="pointer-events-none absolute right-[-140px] top-1/2 hidden -translate-y-1/2 lg:block"
      >
        <svg width="820" height="820" viewBox="0 0 820 820" fill="none" aria-hidden="true" className="opacity-45">
          <circle
            cx="410"
            cy="410"
            r="380"
            stroke="url(#hero-ring-grad)"
            strokeWidth="1"
            strokeDasharray="3 10"
            className="origin-center animate-orbit-slow"
          />
          <circle cx="410" cy="410" r="300" stroke="hsl(38 24% 88% / 0.09)" strokeWidth="1" />
          <circle
            cx="410"
            cy="410"
            r="225"
            stroke="hsl(37 64% 52% / 0.18)"
            strokeWidth="1"
            strokeDasharray="6 14"
            className="origin-center animate-orbit-reverse"
          />
          <defs>
            <linearGradient id="hero-ring-grad" x1="0" y1="0" x2="820" y2="820" gradientUnits="userSpaceOnUse">
              <stop stopColor="hsl(37 64% 52% / 0.45)" />
              <stop offset="0.5" stopColor="hsl(38 24% 88% / 0.08)" />
              <stop offset="1" stopColor="hsl(187 48% 42% / 0.35)" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      {/* Hairline signal rails */}
      <div className="pointer-events-none absolute inset-x-0 top-[24%] h-px overflow-hidden bg-white/[0.04]">
        <div className="h-full w-1/3 bg-gradient-to-r from-transparent via-gold/40 to-transparent animate-signal-beam" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[18%] h-px overflow-hidden bg-white/[0.04]">
        <div
          className="h-full w-1/4 bg-gradient-to-r from-transparent via-teal/50 to-transparent animate-signal-beam"
          style={{ animationDelay: "3.1s" }}
        />
      </div>

      {/* Cursor spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{ background: spotlight }}
      />

      <div className="section-container relative z-10 w-full pb-20 pt-32 lg:pb-24 lg:pt-36">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Masked headline entrance + Magnetic CTA */}
          <motion.div style={{ y: copyY }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: MOTION_EASE }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md"
            >
              <Terminal className="h-3 w-3 text-gold" />
              <span className="eyebrow-label text-sand/90">LangGraph · 7-Node Pipeline</span>
            </motion.div>

            <h1 className="font-display text-[2.6rem] font-bold leading-[1.06] tracking-[-0.025em] text-cream sm:text-6xl lg:text-[4.35rem]">
              <span className="block overflow-hidden pb-1.5">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.06, ease: MOTION_EASE }}
                >
                  Your campaigns run themselves.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block italic font-medium text-gold"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.16, ease: MOTION_EASE }}
                >
                  You sign off on the winner.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: MOTION_EASE }}
              className="mt-7 max-w-xl font-body text-base leading-relaxed text-sand/75 sm:text-[1.08rem]"
            >
              CampaignX turns a plain-English banking brief into a 7-agent LangGraph run. It splits 5,000 customer records, pauses for human approval, and optimizes each iteration on real open and click weights.
            </motion.p>

            {/* Magnetic Button-in-Button CTA cluster */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.38, ease: MOTION_EASE }}
              className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <MagneticButton className="w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onGetStarted}
                  className="group inline-flex h-[52px] w-full items-center justify-between gap-4 rounded-full bg-gold py-2 pl-7 pr-2 text-sm font-semibold tracking-tight text-navy shadow-[0_20px_40px_-14px_rgba(200,146,58,0.5)] transition-colors duration-200 hover:bg-amber-400 active:scale-[0.98] sm:w-auto"
                >
                  <span>Launch a Campaign</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/15 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                    <ArrowRight className="h-4 w-4" strokeWidth={2} />
                  </span>
                </button>
              </MagneticButton>

              <button
                type="button"
                onClick={() => document.getElementById("workflow")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-6 text-sm font-medium text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-200 hover:border-gold/45 hover:bg-white/[0.08] active:scale-[0.98]"
              >
                <span>Explore Pipeline</span>
                <ArrowDown className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </motion.div>

            {/* Count-up metric strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.46, ease: MOTION_EASE }}
              className="mt-14 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:gap-6"
            >
              <div>
                <p className="text-mono-num whitespace-nowrap text-xl font-semibold text-cream sm:text-2xl">
                  <AnimatedCounter to={5000} duration={1.1} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-sand/55">
                  Cohort Rows
                </p>
              </div>
              <div className="border-l border-white/10 pl-4 sm:pl-6">
                <p className="text-mono-num whitespace-nowrap text-xl font-semibold text-cream sm:text-2xl">
                  <AnimatedCounter to={7} prefix="0" duration={0.8} />
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-sand/55">
                  Graph Nodes
                </p>
              </div>
              <div className="border-l border-white/10 pl-4 sm:pl-6">
                <p className="text-mono-num whitespace-nowrap text-xl font-semibold text-gold sm:text-2xl">
                  70 / 30
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-sand/55">
                  Click / Open
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column: Double-Bezel Interactive Graph Preview */}
          <motion.div
            style={{ y: workbenchY }}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.22, ease: MOTION_EASE }}
            className="relative lg:col-span-5"
          >
            <div className="bezel-outer-dark">
              <div className="bezel-inner-dark overflow-hidden">
                {/* Clean domain header (no fake macOS dots) */}
                <div className="relative flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <GitBranch className="h-3.5 w-3.5 text-gold" />
                    <span className="font-mono text-[11px] tracking-wide text-sand/85">
                      xdeposit_run.graph
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-sand/70 transition-colors hover:border-gold/40 hover:text-cream"
                  >
                    {paused ? "Resume loop" : "Sample run"}
                  </button>

                  {/* Auto-advance countdown hairline */}
                  {!paused && (
                    <motion.span
                      key={stage}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: STAGE_DURATION_MS / 1000, ease: "linear" }}
                      style={{ transformOrigin: "0% 50%" }}
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gold/65"
                    />
                  )}
                </div>

                {/* Stage switcher */}
                <div className="grid grid-cols-4 border-b border-white/10 bg-black/20">
                  {STAGES.map((s) => {
                    const active = stage === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleSelectStage(s.id)}
                        className={`relative py-3 text-center font-mono text-[10.5px] transition-colors ${
                          active ? "text-cream" : "text-sand/45 hover:text-sand/80"
                        }`}
                      >
                        <span className="block text-[9px] text-gold/80">{s.step}</span>
                        <span className="mt-0.5 block font-body text-[11.5px] font-medium">
                          {s.label}
                        </span>
                        {active && (
                          <motion.span
                            layoutId="hero-stage-underline"
                            transition={{ type: "spring", stiffness: 420, damping: 34 }}
                            className="absolute inset-x-0 bottom-0 h-[2px] bg-gold"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Animated stage preview */}
                <div className="min-h-[290px] p-5 sm:p-6">
                  <AnimatePresence mode="wait">
                    {stage === "brief" && (
                      <motion.div
                        key="brief"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                            <FileCode2 className="h-3.5 w-3.5" />
                            Parsed Fields
                          </span>
                          <span className="font-mono text-[10px] text-sand/45">node_parse_brief</span>
                        </div>
                        <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 font-body text-xs leading-relaxed text-sand/85">
                          “Launch XDeposit with 1% higher returns and an additional 0.25% bonus for female senior citizens. Include inactive customers.”
                        </p>
                        <div className="grid grid-cols-2 gap-2.5 text-xs">
                          {[
                            ["Product", "XDeposit"],
                            ["Tone", "Formal + Friendly"],
                            ["Sr. Female", "+0.25% bonus"],
                            ["Inactive", "Included"],
                          ].map(([k, v], i) => (
                            <motion.div
                              key={k}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.05 * i, duration: 0.25 }}
                              className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                            >
                              <span className="block font-mono text-[9px] uppercase tracking-wider text-sand/45">
                                {k}
                              </span>
                              <span className="mt-0.5 block font-body font-medium text-cream">{v}</span>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {stage === "split" && (
                      <motion.div
                        key="split"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="space-y-5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                            <Users className="h-3.5 w-3.5" />
                            Balanced Split
                          </span>
                          <span className="font-mono text-[10px] text-sand/45">5,000 rows</span>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-baseline justify-between">
                            <span className="font-body text-xs text-sand/75">Cohort Allocation</span>
                            <span className="text-mono-num text-xs font-semibold text-cream">100.0%</span>
                          </div>
                          <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "50%" }}
                              transition={{ duration: 0.65, ease: MOTION_EASE }}
                              className="h-full bg-teal"
                            />
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "50%" }}
                              transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASE }}
                              className="h-full bg-gold"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="rounded-xl border border-teal/40 bg-teal/15 p-3.5">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-200/85">
                              Segment A
                            </span>
                            <p className="text-mono-num mt-1 text-2xl font-semibold text-cream">2,500</p>
                            <p className="mt-1 font-body text-[11px] text-sand/65">Formal copy</p>
                          </div>
                          <div className="rounded-xl border border-gold/35 bg-gold/10 p-3.5">
                            <span className="font-mono text-[10px] uppercase tracking-wider text-gold">
                              Segment B
                            </span>
                            <p className="text-mono-num mt-1 text-2xl font-semibold text-cream">2,500</p>
                            <p className="mt-1 font-body text-[11px] text-sand/65">Friendly copy</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-[11px] text-sand/70">
                          <GitBranch className="h-3.5 w-3.5 text-gold" />
                          State slimmed and saved to Postgres
                        </div>
                      </motion.div>
                    )}

                    {stage === "review" && (
                      <motion.div
                        key="review"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                            <PauseCircle className="h-3.5 w-3.5" />
                            interrupt() Gate
                          </span>
                          <span className="rounded-full border border-gold/35 bg-gold/15 px-2.5 py-0.5 font-mono text-[10px] text-gold">
                            PAUSED
                          </span>
                        </div>

                        <div className="space-y-2.5">
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                            <span className="font-mono text-[9.5px] uppercase tracking-wider text-sand/50">
                              Variant A · Subject
                            </span>
                            <p className="mt-1 font-body text-xs font-medium text-cream">
                              Secure Higher Returns With XDeposit
                            </p>
                          </div>
                          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                            <span className="font-mono text-[9.5px] uppercase tracking-wider text-sand/50">
                              Variant B · Subject
                            </span>
                            <p className="mt-1 font-body text-xs font-medium text-cream">
                              Meet XDeposit: Better Returns, Less Guesswork
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 pt-1">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setPreviewDecision("regen")}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-3 py-2 font-body text-xs font-medium text-sand transition-colors hover:border-oxblood/60 hover:bg-oxblood/25 hover:text-cream"
                          >
                            <RefreshCw className="h-3.5 w-3.5" />
                            Regenerate
                          </motion.button>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setPreviewDecision("approved")}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest px-3 py-2 font-body text-xs font-semibold text-cream transition-colors hover:bg-forest/90"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Approve Run
                          </motion.button>
                        </div>

                        {previewDecision !== "idle" && (
                          <motion.p
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ type: "spring", stiffness: 360, damping: 24 }}
                            className={`rounded-lg border px-3 py-1.5 font-mono text-[10.5px] ${
                              previewDecision === "approved"
                                ? "border-emerald-400/35 bg-emerald-400/15 text-emerald-200"
                                : "border-gold/35 bg-gold/15 text-gold"
                            }`}
                          >
                            {previewDecision === "approved"
                              ? "Resumed via Command(resume='approved') -> Scheduler"
                              : "Looped back to Content Generator with feedback"}
                          </motion.p>
                        )}
                      </motion.div>
                    )}

                    {stage === "score" && (
                      <motion.div
                        key="score"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: MOTION_EASE }}
                        className="space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">
                            <Trophy className="h-3.5 w-3.5" />
                            Round 03 / 03 · Complete
                          </span>
                          <span className="font-mono text-[10px] text-emerald-300">WINNER</span>
                        </div>

                        <div className="rounded-xl border border-gold/45 bg-gold/[0.08] p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-body text-xs font-semibold text-cream">Variant A</span>
                              <span className="rounded-full bg-gold px-2 py-0.5 font-mono text-[9px] font-semibold uppercase text-navy">
                                Leader
                              </span>
                            </div>
                            <span className="text-mono-num text-base font-semibold text-gold">0.137</span>
                          </div>
                          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "86%" }}
                              transition={{ duration: 0.75, ease: MOTION_EASE }}
                              className="h-full rounded-full bg-gold"
                            />
                          </div>
                          <div className="mt-2 flex justify-between font-mono text-[10px] text-sand/70">
                            <span>Open 24.4%</span>
                            <span>Click 9.2%</span>
                          </div>
                        </div>

                        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                          <div className="flex items-center justify-between">
                            <span className="font-body text-xs font-medium text-sand/85">Variant B</span>
                            <span className="text-mono-num text-base font-semibold text-sand/75">0.129</span>
                          </div>
                          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: "78%" }}
                              transition={{ duration: 0.75, delay: 0.1, ease: MOTION_EASE }}
                              className="h-full rounded-full bg-white/35"
                            />
                          </div>
                          <div className="mt-2 flex justify-between font-mono text-[10px] text-sand/55">
                            <span>Open 21.5%</span>
                            <span>Click 9.2%</span>
                          </div>
                        </div>

                        <p className="text-center font-mono text-[10px] text-sand/50">
                          score = (click_rate × 0.7) + (open_rate × 0.3)
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Grounded Postgres storage caption */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: MOTION_EASE }}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0C1220]/95 px-3.5 py-1.5 shadow-[0_14px_32px_-10px_rgba(0,0,0,0.75)] backdrop-blur-xl lg:absolute lg:-bottom-5 lg:-left-5 lg:mt-0"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span className="font-mono text-[10px] tracking-wide text-sand/90">
                Paused state stored in Postgres
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
