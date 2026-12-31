import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import HealthIndicator from "./HealthIndicator";

interface NavbarProps {
  onNavigate: (section: string) => void;
  currentSection: string;
  healthStatus: "healthy" | "degraded" | "down";
}

const BrandMark = ({ overDark }: { overDark: boolean }) => (
  <span
    className={`relative flex h-7 w-7 items-center justify-center rounded-full ring-1 transition-all duration-300 ${overDark
      ? "bg-white/10 text-cream ring-gold/40"
      : "bg-navy text-cream ring-gold/35"
      }`}
  >
    <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M5 7L12 12L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 17L12 12L19 17" stroke="hsl(37 64% 55%)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.7" fill="hsl(37 64% 55%)" />
    </svg>
  </span>
);

const links = [
  { id: "home", label: "Overview" },
  { id: "dashboard", label: "Workspace" },
  { id: "history", label: "History" },
];

const Navbar = ({ onNavigate, currentSection, healthStatus }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [overHeroDark, setOverHeroDark] = useState(currentSection === "home");

  useEffect(() => {
    const checkScroll = () => {
      const probeY = 42;
      const darkEls = [
        document.getElementById("hero-section"),
        document.getElementById("architecture-section"),
        document.querySelector("footer"),
      ].filter(Boolean) as HTMLElement[];

      if (darkEls.length === 0) {
        setOverHeroDark(currentSection === "home");
        return;
      }

      const isOverDark = darkEls.some((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top <= probeY && rect.bottom >= probeY;
      });
      setOverHeroDark(isOverDark);
    };

    checkScroll();
    const delayed = window.setTimeout(checkScroll, 380);
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });
    return () => {
      window.clearTimeout(delayed);
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [currentSection]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Detached Floating Glass Island Bar */}
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 pointer-events-none">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          className={`pointer-events-auto flex h-[52px] w-full max-w-[760px] items-center justify-between gap-2 rounded-full border py-1.5 pl-2.5 pr-2 backdrop-blur-2xl transition-colors duration-200 md:w-auto md:gap-5 md:pl-3 ${overHeroDark
            ? "border-white/15 bg-[#0B101C]/80 text-cream shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_50px_-15px_rgba(0,0,0,0.65)]"
            : "border-foreground/10 bg-card/90 text-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_18px_40px_-16px_rgba(15,23,42,0.18)]"
            }`}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavClick("home")}
            className="group flex shrink-0 items-center gap-2 rounded-full pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <BrandMark overDark={overHeroDark} />
            <span className="font-display text-[15px] font-bold tracking-[-0.025em]">
              Campaign<span className="text-gold">X</span>
            </span>
          </button>

          {/* Center Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className={`hidden items-center gap-0.5 rounded-full border p-0.5 transition-colors duration-300 sm:flex ${overHeroDark
              ? "border-white/10 bg-white/[0.04]"
              : "border-foreground/10 bg-foreground/[0.035]"
              }`}
          >
            {links.map((link) => {
              const isActive = currentSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`relative rounded-full px-3.5 py-1.5 font-body text-xs font-medium tracking-tight transition-colors duration-200 ${isActive
                    ? overHeroDark
                      ? "text-navy"
                      : "text-cream"
                    : overHeroDark
                      ? "text-sand/75 hover:text-cream"
                      : "text-muted-foreground hover:text-foreground"
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="island-nav-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className={`absolute inset-0 rounded-full shadow-sm ${overHeroDark ? "bg-cream" : "bg-navy"
                        }`}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Status + Button-in-Button CTA */}
          <div className="flex items-center gap-2">
            <div className="hidden lg:block">
              <HealthIndicator
                status={healthStatus}
                theme={overHeroDark ? "dark" : "light"}
                compact
              />
            </div>

            <button
              type="button"
              onClick={() => handleNavClick("dashboard")}
              className={`group hidden items-center gap-2 rounded-full py-1 pl-3.5 pr-1 text-xs font-semibold tracking-tight transition-all duration-300 active:scale-[0.97] sm:inline-flex ${overHeroDark
                ? "bg-gold text-navy hover:bg-amber-400"
                : "bg-navy text-cream hover:bg-navy-soft"
                }`}
            >
              <span>Launch Brief</span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 ${overHeroDark ? "bg-navy/15" : "bg-white/15"
                  }`}
              >
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </span>
            </button>

            {/* Morphing 2-line Hamburger */}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full border transition-colors sm:hidden ${overHeroDark
                ? "border-white/15 bg-white/5 text-cream"
                : "border-foreground/10 bg-foreground/[0.04] text-foreground"
                }`}
            >
              <span
                className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${mobileOpen ? "translate-y-0 rotate-45" : "-translate-y-[3.5px]"
                  }`}
              />
              <span
                className={`absolute h-[1.5px] w-4 rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${mobileOpen ? "translate-y-0 -rotate-45" : "translate-y-[3.5px]"
                  }`}
              />
            </button>
          </div>
        </motion.div>
      </header>

      {/* Full-screen Glass Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0B101C]/90 px-6 pb-10 pt-28 text-cream backdrop-blur-3xl sm:hidden"
          >
            <nav className="space-y-2">
              {links.map((link, idx) => {
                const isActive = currentSection === link.id;
                return (
                  <motion.button
                    key={link.id}
                    type="button"
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 12, opacity: 0 }}
                    transition={{ delay: 0.06 * idx, duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                    onClick={() => handleNavClick(link.id)}
                    className={`flex w-full items-center justify-between border-b border-white/10 py-5 text-left font-display text-3xl font-semibold tracking-tight transition-colors ${isActive ? "text-gold" : "text-cream/90 hover:text-cream"
                      }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-sand/50">0{idx + 1}</span>
                  </motion.button>
                );
              })}
            </nav>

            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.22 }}
              className="space-y-5"
            >
              <div className="flex items-center justify-between">
                <HealthIndicator status={healthStatus} theme="dark" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-sand/50">
                  7-Node Graph
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleNavClick("dashboard")}
                className="flex w-full items-center justify-between rounded-full bg-gold py-2.5 pl-6 pr-2.5 text-sm font-semibold text-navy"
              >
                <span>Launch New Brief</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy/15">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
