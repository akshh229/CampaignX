const Footer = () => {
  return (
    <footer className="border-t border-border bg-card/60 py-14">
      <div className="section-container">
        <div className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-navy text-cream ring-1 ring-gold/30">
                <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M5 7L12 12L19 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M5 17L12 12L19 17" stroke="hsl(38 56% 52%)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="1.6" fill="hsl(38 56% 52%)" />
                </svg>
              </span>
              <span className="text-lg font-display font-bold tracking-tight text-foreground">
                Campaign<span className="text-gold">X</span>
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Autonomous email campaign operations built for regulated financial teams—combining LangGraph orchestration, OpenAPI tool discovery, and auditable human sign-off.
            </p>
          </div>

          <div className="sm:col-span-3 sm:col-start-7">
            <p className="eyebrow-label text-muted-foreground">Architecture</p>
            <ul className="mt-3 space-y-2 text-sm text-foreground/80">
              <li>7-Agent LangGraph Pipeline</li>
              <li>Durable HITL Checkpoints</li>
              <li>Dynamic OpenAPI Discovery</li>
              <li>Weighted 70/30 A/B Scoring</li>
            </ul>
          </div>

          <div className="sm:col-span-3">
            <p className="eyebrow-label text-muted-foreground">Platform Stack</p>
            <ul className="mt-3 space-y-2 font-mono text-xs text-muted-foreground">
              <li>React 18 · Vite · TypeScript</li>
              <li>FastAPI · Python 3.12</li>
              <li>Supabase Postgres · RLS</li>
              <li>Vercel Services · Fluid Compute</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-border/80 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span className="font-mono">© {new Date().getFullYear()} CampaignX · SuperBFSI Operations Desk</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground/80">
            Score = (Click × 0.7) + (Open × 0.3)
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
