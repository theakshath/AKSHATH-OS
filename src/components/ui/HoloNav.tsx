"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

interface HoloNavProps {
  items: NavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
}

export function HoloNav({ items, activeId, onSelect, className }: HoloNavProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [currentActive, setCurrentActive] = useState<string>(activeId || items[0]?.id || "");

  const handleSelect = (id: string) => {
    setCurrentActive(id);
    onSelect?.(id);
  };

  return (
    <nav
      className={cn(
        "relative inline-flex items-center gap-1 p-1.5 rounded-xl border border-accent-cyan/20 bg-background-midnight/80 backdrop-blur-xl shadow-holo-card",
        className
      )}
    >
      {items.map((item) => {
        const isActive = (activeId ?? currentActive) === item.id;
        const isHovered = hoveredId === item.id;

        return (
          <a
            key={item.id}
            href={item.href}
            onClick={() => handleSelect(item.id)}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={cn(
              "relative px-4 py-1.5 rounded-lg text-sm font-sans font-medium transition-colors select-none z-10",
              isActive ? "text-white" : "text-typography-secondary hover:text-white"
            )}
          >
            {/* Active animated pill */}
            {isActive && (
              <motion.div
                layoutId="holoNavActivePill"
                className="absolute inset-0 rounded-lg bg-background-navy/80 border border-accent-cyan/50 shadow-holo-cyan -z-10"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}

            {/* Hover ambient highlight */}
            {isHovered && !isActive && (
              <motion.div
                layoutId="holoNavHover"
                className="absolute inset-0 rounded-lg bg-white/5 -z-10"
                transition={{ duration: 0.15 }}
              />
            )}

            <span className="flex items-center gap-2">
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan shadow-[0_0_6px_#42D9F5]" />
              )}
              {item.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}

