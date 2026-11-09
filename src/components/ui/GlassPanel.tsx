import React from "react";
import { cn } from "@/lib/utils";

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "subtle" | "glow" | "alert";
  interactive?: boolean;
}

export function GlassPanel({
  children,
  variant = "default",
  interactive = false,
  className,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border backdrop-blur-md transition-all duration-300",
        // Base dark glass background
        "bg-background-midnight/80 border-accent-cyan/15",
        // Variant styling
        variant === "default" && "shadow-holo-card hover:border-accent-cyan/35",
        variant === "subtle" && "bg-background-navy/30 border-white/5",
        variant === "glow" && "shadow-holo-cyan border-accent-cyan/40",
        variant === "alert" && "border-accent-red/35 shadow-holo-red",
        // Interactive hover
        interactive && "cursor-pointer hover:shadow-holo-card-hover hover:border-accent-cyan/50 hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      {/* Subtle top edge specular reflection */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none rounded-t-xl" />
      {children}
    </div>
  );
}

