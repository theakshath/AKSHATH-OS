"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { CornerBrackets, SpecularHighlight } from "./HoloEffects";

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "deep" | "subtle" | "glow" | "alert";
  corners?: boolean;
  interactive?: boolean;
  intensity?: "normal" | "crisp";
}

export function GlassPanel({
  children,
  variant = "default",
  corners = false,
  interactive = false,
  intensity = "normal",
  className,
  ...props
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "relative rounded-xl border transition-all duration-300",
        // Blur & surface background
        intensity === "normal" ? "backdrop-blur-md" : "backdrop-blur-xl",
        // Variant styling
        variant === "default" && "bg-background-midnight/80 border-accent-cyan/15 shadow-holo-card",
        variant === "deep" && "bg-background-navy/60 border-accent-cyan/20 shadow-holo-card",
        variant === "subtle" && "bg-background-midnight/40 border-white/5",
        variant === "glow" && "bg-background-midnight/85 border-accent-cyan/40 shadow-holo-cyan",
        variant === "alert" && "bg-background-midnight/85 border-accent-red/35 shadow-holo-red",
        // Interactive styling
        interactive && [
          "cursor-pointer group",
          "hover:border-accent-cyan/50 hover:shadow-holo-card-hover hover:-translate-y-0.5",
          variant === "alert" && "hover:border-accent-red/60 hover:shadow-holo-red",
        ],
        className
      )}
      {...props}
    >
      <SpecularHighlight opacity={variant === "glow" ? "medium" : "low"} />
      {corners && <CornerBrackets variant={variant === "alert" ? "red" : "cyan"} size="sm" />}
      {children}
    </div>
  );
}
