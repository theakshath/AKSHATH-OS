import React from "react";
import { cn } from "@/lib/utils";

export interface HoloButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  glow?: boolean;
}

export function HoloButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  glow = false,
  className,
  ...props
}: HoloButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex items-center justify-center font-display font-medium tracking-wide transition-all duration-200 select-none",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none",
        // Sizes
        size === "sm" && "text-xs px-3.5 py-1.5 rounded-lg gap-1.5",
        size === "md" && "text-sm px-5 py-2.5 rounded-lg gap-2",
        size === "lg" && "text-base px-6 py-3 rounded-xl gap-2.5",
        // Variants
        variant === "primary" && [
          "bg-accent-cyan text-background-midnight font-semibold",
          "hover:bg-[#6be4fc] border border-accent-cyan/60",
          glow && "shadow-holo-cyan",
        ],
        variant === "secondary" && [
          "bg-accent-red text-white font-semibold",
          "hover:bg-[#ff4f58] border border-accent-red/60",
          glow && "shadow-holo-red",
        ],
        variant === "outline" && [
          "bg-background-navy/40 text-typography-primary border border-accent-cyan/25",
          "hover:border-accent-cyan/60 hover:bg-background-navy/70 hover:text-white",
          glow && "hover:shadow-holo-cyan",
        ],
        className
      )}
      {...props}
    >
      {icon && <span className="transition-transform group-hover:scale-105">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}

