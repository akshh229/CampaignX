import { useCallback, type HTMLAttributes, type MouseEvent } from "react";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "light" | "dark";
}

/**
 * Updates cursor position purely via CSS variables to avoid React re-renders.
 */
const SpotlightCard = ({
  variant = "light",
  className = "",
  onMouseMove,
  children,
  ...props
}: SpotlightCardProps) => {
  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
      onMouseMove?.(e);
    },
    [onMouseMove],
  );

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`spotlight-card ${variant === "dark" ? "spotlight-card-dark" : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;
