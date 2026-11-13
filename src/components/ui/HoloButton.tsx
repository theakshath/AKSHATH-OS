"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

export interface HoloButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  glow?: boolean;
  magnetic?: boolean;
  loading?: boolean;
}

export function HoloButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  glow = false,
  magnetic = false,
  loading = false,
  className,
  disabled,
  ...props
}: HoloButtonProps) {
  const buttonContent = (
    <button
      disabled={disabled || loading}
      className={cn(
        "group relative inline-flex items-center justify-center font-display font-medium tracking-wide transition-all duration-200 select-none",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan/60 active:scale-[0.98]",
        "disabled:opacity-40 disabled:pointer-events-none",
        // Sizes
        size === "sm" && "text-xs px-3.5 py-1.5 rounded-lg gap-1.5",
        size === "md" && "text-sm px-5 py-2.5 rounded-lg gap-2",
        size === "lg" && "text-base px-6 py-3 rounded-xl gap-2.5",
        // Variants
        variant === "primary" && [
          "bg-accent-cyan text-background-midnight font-bold",
          "hover:brightness-110 hover:shadow-holo-cyan border border-accent-cyan/70",
          glow && "shadow-holo-cyan",
        ],
        variant === "secondary" && [
          "bg-accent-red text-white font-bold",
          "hover:brightness-110 hover:shadow-holo-red border border-accent-red/70",
          glow && "shadow-holo-red",
        ],
        variant === "outline" && [
          "bg-background-midnight/70 text-typography-primary border border-accent-cyan/30 backdrop-blur-sm",
          "hover:border-accent-cyan/70 hover:bg-background-navy/80 hover:text-white",
          glow && "hover:shadow-holo-cyan",
        ],
        variant === "ghost" && [
          "bg-transparent text-typography-secondary hover:text-white hover:bg-background-navy/40",
          "border border-transparent hover:border-white/10",
        ],
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {icon && iconPosition === "left" && (
            <span className="transition-transform group-hover:scale-110">{icon}</span>
          )}
          <span>{children}</span>
          {icon && iconPosition === "right" && (
            <span className="transition-transform group-hover:translate-x-0.5">{icon}</span>
          )}
        </>
      )}
    </button>
  );

  if (magnetic && !disabled && !loading) {
    return <Magnetic strength={0.2}>{buttonContent}</Magnetic>;
  }

  return buttonContent;
}
