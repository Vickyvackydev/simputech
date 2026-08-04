import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  glow = false,
  className = "",
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";
  
  const sizeStyles = {
    sm: "px-3.5 py-1.5 text-xs rounded-md",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base rounded-xl",
  };

  const variantStyles = {
    primary: "bg-primary text-text-primary hover:bg-blue-600 border border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:-translate-y-0.5 active:translate-y-0",
    secondary: "bg-secondary text-text-primary hover:bg-violet-700 border border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:-translate-y-0.5 active:translate-y-0",
    outline: "border border-border-subtle bg-transparent text-text-primary hover:bg-surface/50 hover:border-text-secondary/30",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface/30",
  };

  const glowStyles = glow ? "relative after:absolute after:inset-0 after:rounded-lg after:bg-primary/20 after:blur-md after:-z-10" : "";

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${glowStyles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
