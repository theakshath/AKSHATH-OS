import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "cyan" | "red" | "neutral";
  pulse?: boolean;
}

export function Badge({
  children,
  variant = "cyan",
  pulse = false,
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-wider px-2.5 py-0.5 rounded-full border",
        variant === "cyan" && "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/25",
        variant === "red" && "bg-accent-red/10 text-accent-red border-accent-red/30",
        variant === "neutral" && "bg-background-navy/50 text-typography-secondary border-white/10",
        className
      )}
      {...props}
    >
      {pulse && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            variant === "cyan" && "bg-accent-cyan animate-pulse",
            variant === "red" && "bg-accent-red animate-pulse",
            variant === "neutral" && "bg-typography-secondary"
          )}
        />
      )}
      {children}
    </span>
  );
}

