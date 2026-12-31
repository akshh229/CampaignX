import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });
  const watermarkY = useTransform(scrollYProgress, [0, 1], [36, 0]);
  const watermarkOpacity = useTransform(scrollYProgress, [0, 1], [0.02, 0.055]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/10 bg-[#080C15] pt-16 text-sand"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-cream ring-1 ring-gold/35">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M5 7L12 12L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 17L12 12L19 17" stroke="hsl(37 64% 55%)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="1.7" fill="hsl(37 64% 55%)" />
                </svg>
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-cream">
                Campaign<span className="text-gold">X</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-sand/65">
              Multi-agent email campaign operations. Parse briefs, split cohorts, pause for human sign-off, and iterate on measured results.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10.5px] text-sand/75">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Supabase Postgres · Vercel Services
            </div>
          </div>

          <div className="sm:col-span-3 sm:col-start-7">
            <p className="eyebrow-label text-gold/80">Pipeline</p>
            <ul className="mt-4 space-y-2.5 font-body text-sm text-sand/75">
              <li>7-Node LangGraph Loop</li>
              <li>Postgres HITL Checkpoints</li>
              <li>OpenAPI Schema Discovery</li>
              <li>70/30 Click-Weighted Scoring</li>
            </ul>
          </div>

          <div className="sm:col-span-3">
            <p className="eyebrow-label text-gold/80">Stack</p>
            <ul className="mt-4 space-y-2.5 font-mono text-xs text-sand/60">
              <li>React 18 · Vite · TypeScript</li>
              <li>FastAPI · Python 3.12</li>
              <li>Supabase Postgres · RLS</li>
              <li>Vercel Fluid Compute</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-6 text-xs text-sand/50 sm:flex-row sm:items-center">
          <span className="font-mono">© {new Date().getFullYear()} CampaignX</span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-sand/70">
            score = (click × 0.7) + (open × 0.3)
          </span>
        </div>
      </div>

      {/* Scroll-linked parallax architectural watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden pt-2 text-center leading-none"
      >
        <motion.span
          style={{ y: watermarkY, opacity: watermarkOpacity }}
          className="inline-block translate-y-[18%] font-display text-[clamp(4.5rem,17vw,15rem)] font-extrabold tracking-[-0.06em] text-white"
        >
          CAMPAIGNX
        </motion.span>
      </div>
    </footer>
  );
};

export default Footer;
