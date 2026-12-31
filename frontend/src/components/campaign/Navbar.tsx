import { useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import HealthIndicator from "./HealthIndicator";

interface NavbarProps {
  onNavigate: (section: string) => void;
  currentSection: string;
  healthStatus: "healthy" | "degraded" | "down";
}

const BrandMark = () => (
  <span className="relative flex h-7 w-7 items-center justify-center rounded-md bg-navy text-cream shadow-sm ring-1 ring-gold/35">
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
      <path d="M5 7L12 12L19 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 17L12 12L19 17" stroke="hsl(38 56% 52%)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="1.6" fill="hsl(38 56% 52%)" />
    </svg>
  </span>
);

const Navbar = ({ onNavigate, currentSection, healthStatus }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const links = [
    { id: "home", label: "Overview" },
    { id: "dashboard", label: "Workspace" },
    { id: "history", label: "History" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="section-container">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate("home")}
              className="group flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
            >
              <BrandMark />
              <span className="text-[17px] font-display font-bold tracking-tight">
                Campaign<span className="text-gold transition-colors group-hover:text-oxblood">X</span>
              </span>
            </button>

            <nav className="hidden sm:flex items-center gap-1 rounded-full border border-border/80 bg-card/80 p-1 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
              {links.map((link) => {
                const isActive = currentSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => onNavigate(link.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                      isActive ? "text-cream" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-navy shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <HealthIndicator status={healthStatus} />
            </div>

            {currentSection !== "dashboard" && (
              <Button
                variant="default"
                size="sm"
                onClick={() => onNavigate("dashboard")}
                className="hidden sm:inline-flex rounded-full bg-navy px-4 text-xs font-medium text-cream hover:bg-navy-soft transition-all group"
              >
                New Brief
                <ArrowUpRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              aria-label="Toggle menu"
              className="sm:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[1.5px] w-full origin-left bg-gradient-to-r from-navy via-gold to-oxblood opacity-80"
      />

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-border/80 bg-card/95 backdrop-blur-xl sm:hidden"
          >
            <div className="section-container space-y-1.5 py-4">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    setMobileOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                    currentSection === link.id
                      ? "bg-navy text-cream"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <span>{link.label}</span>
                  {currentSection === link.id && <span className="h-1.5 w-1.5 rounded-full bg-gold" />}
                </button>
              ))}
              <div className="mt-3 border-t border-border/70 pt-3 px-1">
                <HealthIndicator status={healthStatus} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
