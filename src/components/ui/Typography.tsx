import React from "react";
import { cn } from "@/lib/utils";

/**
 * Technical Monospace Label
 */
export function MonoLabel({
  children,
  variant = "cyan",
  size = "sm",
  className,
}: {
  children: React.ReactNode;
  variant?: "cyan" | "red" | "silver" | "muted";
  size?: "xs" | "sm" | "md";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono uppercase tracking-widest inline-flex items-center gap-1.5",
        size === "xs" && "text-[10px]",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        variant === "cyan" && "text-accent-cyan",
        variant === "red" && "text-accent-red",
        variant === "silver" && "text-typography-secondary",
        variant === "muted" && "text-typography-muted",
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * HoloHeading for prominent titles and section headers
 */
export function HoloHeading({
  children,
  as: Component = "h2",
  size = "lg",
  glow = false,
  className,
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "sm" | "md" | "lg" | "xl" | "hero";
  glow?: boolean;
  className?: string;
}) {
  return (
    <Component
      className={cn(
        "font-display font-bold tracking-tight text-white",
        size === "sm" && "text-lg sm:text-xl",
        size === "md" && "text-xl sm:text-2xl",
        size === "lg" && "text-2xl sm:text-3xl lg:text-4xl",
        size === "xl" && "text-3xl sm:text-4xl lg:text-5xl leading-tight",
        size === "hero" && "text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05]",
        glow && "drop-shadow-[0_0_20px_rgba(66,217,245,0.35)]",
        className
      )}
    >
      {children}
    </Component>
  );
}

/**
 * BodyText with high contrast readability and strict color tokens
 */
export function BodyText({
  children,
  variant = "secondary",
  size = "md",
  className,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "muted";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-sans leading-relaxed",
        size === "sm" && "text-sm",
        size === "md" && "text-base",
        size === "lg" && "text-lg sm:text-xl",
        variant === "primary" && "text-typography-primary font-medium",
        variant === "secondary" && "text-typography-secondary font-normal",
        variant === "muted" && "text-typography-muted font-normal",
        className
      )}
    >
      {children}
    </p>
  );
}

/**
 * Standardized Section Header with eyebrow, heading, and description
 */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" && "text-center mx-auto max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <div className={cn("flex items-center gap-2", align === "center" && "justify-center")}>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_8px_#42D9F5]" />
          <MonoLabel variant="cyan" size="sm">
            {eyebrow}
          </MonoLabel>
        </div>
      )}
      <HoloHeading as="h2" size="xl">
        {title}{" "}
        {highlight && (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-white to-accent-cyan">
            {highlight}
          </span>
        )}
      </HoloHeading>
      {description && <BodyText variant="secondary" size="md">{description}</BodyText>}
    </div>
  );
}

