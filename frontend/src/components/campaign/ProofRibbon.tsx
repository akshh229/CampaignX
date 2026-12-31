const items = [
  "5,000 customer records",
  "7 LangGraph nodes",
  "OpenAPI tool discovery",
  "Supabase Postgres RLS",
  "70/30 click-weighted scoring",
  "3 optimization rounds",
  "Human approval gate",
  "Vercel Fluid Compute",
];

const ProofRibbon = () => {
  const repeated = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-b border-border/80 bg-[#0D1322] py-3.5 text-sand/70">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0D1322] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0D1322] to-transparent" />

      <div className="marquee-track flex w-max animate-marquee items-center gap-10">
        {repeated.map((label, i) => (
          <div key={`${label}-${i}`} className="flex shrink-0 items-center gap-10">
            <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.15em]">
              {label}
            </span>
            <span className="h-1 w-1 rotate-45 rounded-[1px] bg-gold/65" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProofRibbon;
