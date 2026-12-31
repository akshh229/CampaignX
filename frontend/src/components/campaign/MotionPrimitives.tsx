import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Razor-thin GPU-accelerated scroll progress line fixed at the very top edge.
 */
export const ScrollProgressRail = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-gradient-to-r from-teal via-gold to-amber-300"
    />
  );
};

/**
 * Pulls button slightly toward the pointer using motion values (no React re-renders).
 */
export const MagneticButton = ({
  children,
  className = "",
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/**
 * Scroll-linked entrance block using `amount: "some"` so tall sections never stall invisible.
 */
export const RevealBlock = ({
  children,
  delay = 0,
  y = 22,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: "some" }}
    transition={{ duration: 0.58, delay, ease: MOTION_EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/**
 * Spring-free smooth numeric count-up triggered when scrolled into view.
 */
export const AnimatedCounter = ({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.15,
  className = "",
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;

    const controls = animate(0, to, {
      duration,
      ease: MOTION_EASE,
      onUpdate(value) {
        if (decimals > 0) {
          node.textContent = `${prefix}${value.toFixed(decimals)}${suffix}`;
        } else {
          node.textContent = `${prefix}${Math.round(value).toLocaleString()}${suffix}`;
        }
      },
    });
    return () => controls.stop();
  }, [decimals, duration, inView, prefix, suffix, to]);

  const initialText =
    decimals > 0
      ? `${prefix}${to.toFixed(decimals)}${suffix}`
      : `${prefix}${to.toLocaleString()}${suffix}`;

  return (
    <span ref={ref} className={className}>
      {initialText}
    </span>
  );
};
