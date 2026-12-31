interface HealthIndicatorProps {
  status: "healthy" | "degraded" | "down";
}

const config = {
  healthy: {
    label: "All Systems Operational",
    dotClass: "bg-forest",
    pingClass: "bg-forest",
    wrapClass: "border-forest/20 bg-forest/[0.06] text-forest",
  },
  degraded: {
    label: "Degraded Performance",
    dotClass: "bg-terracotta",
    pingClass: "bg-terracotta",
    wrapClass: "border-terracotta/25 bg-terracotta/[0.08] text-terracotta",
  },
  down: {
    label: "Service Disruption",
    dotClass: "bg-oxblood",
    pingClass: "bg-oxblood",
    wrapClass: "border-oxblood/25 bg-oxblood/[0.08] text-oxblood",
  },
};

const HealthIndicator = ({ status }: HealthIndicatorProps) => {
  const { label, dotClass, pingClass, wrapClass } = config[status];

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border px-2.5 py-1 text-[11px] font-mono font-medium tracking-tight ${wrapClass}`}
    >
      <span className="relative flex h-2 w-2">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${pingClass}`}
        />
        <span className={`relative inline-flex h-2 w-2 rounded-full ${dotClass}`} />
      </span>
      <span>{label}</span>
    </div>
  );
};

export default HealthIndicator;
