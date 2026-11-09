import React from "react";
import { cn } from "@/lib/utils";

/**
 * Corner bracket accents for HUD/telemetry panels
 */
export function CornerBrackets({
  variant = "cyan",
  size = "sm",
  className,
}: {
  variant?: "cyan" | "red" | "silver";
  size?: "sm" | "md";
  className?: string;
}) {
  const colorClass =
    variant === "cyan"
      ? "border-accent-cyan/60"
      : variant === "red"
      ? "border-accent-red/60"
      : "border-typography-secondary/40";

  const dimensionClass = size === "sm" ? "w-2 h-2" : "w-3.5 h-3.5";

  return (
    <div className={cn("pointer-events-none absolute inset-0 z-10", className)}>
      <span className={cn("absolute top-0 left-0 border-t border-l", dimensionClass, colorClass)} />
      <span className={cn("absolute top-0 right-0 border-t border-r", dimensionClass, colorClass)} />
      <span className={cn("absolute bottom-0 left-0 border-b border-l", dimensionClass, colorClass)} />
      <span className={cn("absolute bottom-0 right-0 border-b border-r", dimensionClass, colorClass)} />
    </div>
  );
}

/**
 * Specular reflection bar for glass panels
 */
export function SpecularHighlight({
  opacity = "low",
  className,
}: {
  opacity?: "low" | "medium" | "high";
  className?: string;
}) {
  const opacityVal =
    opacity === "low" ? "via-white/8" : opacity === "medium" ? "via-white/15" : "via-white/25";

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent to-transparent",
        opacityVal,
        className
      )}
    />
  );
}

/**
 * Ambient soft glowing orb (Strictly Cyan or Red, never purple/pink)
 */
export function AmbientGlow({
  color = "cyan",
  size = "md",
  intensity = "subtle",
  className,
}: {
  color?: "cyan" | "red";
  size?: "sm" | "md" | "lg";
  intensity?: "subtle" | "medium";
  className?: string;
}) {
  const sizeMap = {
    sm: "w-[240px] h-[240px] blur-[80px]",
    md: "w-[450px] h-[350px] blur-[120px]",
    lg: "w-[650px] h-[500px] blur-[160px]",
  };

  const colorMap = {
    cyan: intensity === "subtle" ? "bg-accent-cyan/8" : "bg-accent-cyan/15",
    red: intensity === "subtle" ? "bg-accent-red/5" : "bg-accent-red/12",
  };

  return (
    <div
      className={cn(
        "pointer-events-none absolute rounded-full -z-10",
        sizeMap[size],
        colorMap[color],
        className
      )}
    />
  );
}

