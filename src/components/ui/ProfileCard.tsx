"use client";

import React from "react";
import Image from "next/image";
import { User, Activity, MapPin, Terminal, CheckCircle2, Shield } from "lucide-react";
import { GlassPanel } from "./GlassPanel";
import { Badge } from "./Badge";
import { MonoLabel, HoloHeading, BodyText } from "./Typography";
import { HoloButton } from "./HoloButton";

export interface ProfileCardProps {
  name: string;
  role: string;
  location: string;
  avatarUrl?: string;
  statusText?: string;
  focusArea: string;
  metrics: Array<{ label: string; value: string }>;
  onContactClick?: () => void;
}

export function ProfileCard({
  name,
  role,
  location,
  avatarUrl = "/profile.jpg",
  statusText = "SYSTEMS_ACTIVE // OPEN FOR ROLES",
  focusArea,
  metrics,
  onContactClick,
}: ProfileCardProps) {
  return (
    <GlassPanel variant="deep" corners className="p-6 sm:p-8 space-y-6">
      {/* Top Profile Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-accent-cyan/15 pb-6">
        <div className="flex items-center gap-4">
          {/* Holographic Avatar Wireframe Frame */}
          <div className="relative w-16 h-16 rounded-xl bg-background-midnight border-2 border-accent-cyan/40 shadow-holo-cyan flex items-center justify-center text-accent-cyan overflow-hidden">
            {avatarUrl ? (
              <Image
                src={avatarUrl}
                alt={name}
                width={64}
                height={64}
                className="w-full h-full object-cover object-[center_18%]"
              />
            ) : (
              <User className="w-8 h-8" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-accent-cyan/25 to-transparent pointer-events-none" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <HoloHeading as="h3" size="md">
                {name}
              </HoloHeading>
              <Badge variant="cyan" pulse>
                ONLINE
              </Badge>
            </div>
            <p className="font-sans text-sm text-typography-secondary font-medium">{role}</p>
            <div className="flex items-center gap-2 text-xs font-mono text-typography-muted">
              <MapPin className="w-3.5 h-3.5 text-accent-cyan" />
              <span>{location}</span>
            </div>
          </div>
        </div>

        {/* Action */}
        <HoloButton
          variant="primary"
          size="sm"
          glow
          onClick={onContactClick}
          icon={<Terminal className="w-3.5 h-3.5" />}
        >
          Initialize Comm
        </HoloButton>
      </div>

      {/* Focus Area & Status Feed */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-3.5 rounded-lg bg-background-midnight/80 border border-white/5 space-y-1">
          <MonoLabel variant="muted" size="xs">
            CURRENT_FOCUS
          </MonoLabel>
          <p className="font-sans text-xs text-typography-primary font-medium">{focusArea}</p>
        </div>
        <div className="p-3.5 rounded-lg bg-background-midnight/80 border border-accent-cyan/15 space-y-1">
          <MonoLabel variant="cyan" size="xs">
            TELEMETRY_STATUS
          </MonoLabel>
          <p className="font-mono text-xs text-accent-cyan font-medium truncate">{statusText}</p>
        </div>
      </div>

      {/* Numerical Metrics Bar */}
      <div className="grid grid-cols-3 gap-3 pt-2">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="p-3 rounded-lg bg-background-navy/40 border border-white/5 text-center space-y-1"
          >
            <span className="block font-display text-xl sm:text-2xl font-bold text-white">
              {metric.value}
            </span>
            <span className="block font-mono text-[10px] text-typography-muted uppercase tracking-wider">
              {metric.label}
            </span>
          </div>
        ))}
      </div>
    </GlassPanel>
  );
}

