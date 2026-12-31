interface HealthIndicatorProps {
  status: "healthy" | "degraded" | "down";
  theme?: "light" | "dark";
  compact?: boolean;
}

const lightConfig = {
  healthy: {
    label: "Systems Operational",
    short: "Live",
    dotClass: "bg-forest",
    pingClass: "bg-forest",
    wrapClass: "border-forest/20 bg-forest/[0.07] text-forest",
  },
  degraded: {
    label: "Degraded",
    short: "Degraded",
    dotClass: "bg-terracotta",
    pingClass: "bg-terracotta",
    wrapClass: "border-terracotta/25 bg-terracotta/[0.08] text-terracotta",
  },
  down: {
    label: "Offline",
    short: "Offline",
    dotClass: "bg-oxblood",
    pingClass: "bg-oxblood",
    wrapClass: "border-oxblood/25 bg-oxblood/[0.08] text-oxblood",
  },
};

const darkConfig = {
  healthy: {
    label: "Systems Operational",
    short: "Live",
    dotClass: "bg-emerald-400",
    pingClass: "bg-emerald-400",
    wrapClass: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300",
  },
  degraded: {
    label: "Degraded",
    short: "Degraded",
    dotClass: "bg-amber-400",
    pingClass: "bg-amber-400",
    wrapClass: "border-amber-400/25 bg-amber-400/10 text-amber-300",
  },
  down: {
    label: "Offline",
    short: "Offline",
    dotClass: "bg-rose-400",
    pingClass: "bg-rose-400",
    wrapClass: "border-rose-400/25 bg-rose-400/10 text-rose-300",
  },
};

const HealthIndicator = ({
  status,
  theme = "light",
  compact = false,
}: HealthIndicatorProps) => {
  const { label, short, dotClass, pingClass, wrapClass } =
    theme === "dark" ? darkConfig[status] : lightConfig[status];

  return (
    <div
      title={label}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-tight transition-colors duration-300 ${wrapClass}`}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-65 ${pingClass}`}
        />
        <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dotClass}`} />
      </span>
      <span>{compact ? short : label}</span>
    </div>
  );
};

export default HealthIndicator;
