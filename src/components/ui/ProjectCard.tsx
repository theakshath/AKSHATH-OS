"use client";

import React, { useState } from "react";
import { ArrowUpRight, ExternalLink, Code2, Terminal } from "lucide-react";
import { GlassPanel } from "./GlassPanel";
import { Badge } from "./Badge";
import { MonoLabel, HoloHeading, BodyText } from "./Typography";
import { HoloButton } from "./HoloButton";

export interface ProjectCardProps {
  id: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  status?: "ONLINE" | "IN_PROGRESS" | "DEPLOYED" | "ARCHIVED";
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export function ProjectCard({
  title,
  category,
  description,
  techStack,
  status = "ONLINE",
  demoUrl = "#",
  githubUrl = "#",
  featured = false,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <GlassPanel
      variant={featured ? "glow" : "default"}
      corners
      interactive
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="p-6 flex flex-col justify-between h-full group"
    >
      <div className="space-y-4">
        {/* Header telemetry & status */}
        <div className="flex items-center justify-between gap-2 border-b border-accent-cyan/15 pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5 text-accent-cyan" />
            <MonoLabel variant="silver" size="xs">
              {category}
            </MonoLabel>
          </div>
          <Badge
            variant={status === "ONLINE" || status === "DEPLOYED" ? "cyan" : "red"}
            pulse={status === "ONLINE"}
          >
            {status}
          </Badge>
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <div className="flex items-center justify-between group-hover:text-accent-cyan transition-colors">
            <HoloHeading as="h3" size="md" className="group-hover:text-accent-cyan transition-colors">
              {title}
            </HoloHeading>
            <ArrowUpRight className="w-5 h-5 text-typography-muted group-hover:text-accent-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>
          <BodyText variant="secondary" size="sm">
            {description}
          </BodyText>
        </div>
      </div>

      <div className="space-y-5 pt-6">
        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded text-[11px] font-mono bg-background-navy/60 border border-white/10 text-typography-secondary group-hover:border-accent-cyan/25 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-3 border-t border-accent-cyan/10">
          <HoloButton
            variant="outline"
            size="sm"
            icon={<ExternalLink className="w-3.5 h-3.5" />}
            onClick={() => window.open(demoUrl, "_blank")}
            className="flex-1"
          >
            Launch Demo
          </HoloButton>
          <HoloButton
            variant="ghost"
            size="sm"
            icon={<Code2 className="w-3.5 h-3.5" />}
            onClick={() => window.open(githubUrl, "_blank")}
            aria-label="View source repository"
          />
        </div>
      </div>
    </GlassPanel>
  );
}
