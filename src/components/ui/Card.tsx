import React, { useRef } from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: boolean;
  glowColor?: "primary" | "secondary";
  borderGlow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  glow = true,
  glowColor = "primary",
  borderGlow = true,
  className = "",
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glow) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--x", `${x}px`);
    cardRef.current.style.setProperty("--y", `${y}px`);
  };

  const glowColorStyle = 
    glowColor === "secondary" 
      ? "radial-gradient(800px circle at var(--x, 0px) var(--y, 0px), rgba(124, 58, 237, 0.08), transparent 40%)"
      : "radial-gradient(800px circle at var(--x, 0px) var(--y, 0px), rgba(59, 130, 246, 0.08), transparent 40%)";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden rounded-2xl bg-surface border border-border-subtle p-6 transition-all duration-500 hover:border-text-secondary/20 group ${className}`}
      style={{
        // Define dynamic inline background glow style
        backgroundImages: glow ? glowColorStyle : undefined,
      } as React.CSSProperties}
      {...props}
    >
      {/* Background glow overlay */}
      {glow && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-0"
          style={{
            background: glowColorStyle,
          }}
        />
      )}
      
      {/* Subtle border shine effect */}
      {borderGlow && (
        <div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 border border-primary/20 -z-0"
          style={{
            maskImage: glowColorStyle,
            WebkitMaskImage: glowColorStyle,
          }}
        />
      )}

      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default Card;
