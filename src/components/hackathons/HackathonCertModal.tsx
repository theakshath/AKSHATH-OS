"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Award,
  Calendar,
  MapPin,
  Building,
  ShieldCheck,
  ExternalLink,
} from "lucide-react";
import { HackathonItem } from "@/data/hackathons";
import { HoloButton } from "@/components/ui/HoloButton";

interface HackathonCertModalProps {
  hackathon: HackathonItem | null;
  onClose: () => void;
}

export function HackathonCertModal({ hackathon, onClose }: HackathonCertModalProps) {
  const [zoomScale, setZoomScale] = useState(1);

  useEffect(() => {
    setZoomScale(1);
  }, [hackathon]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!hackathon) return null;

  const handleZoomIn = () => setZoomScale((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoomScale((prev) => Math.max(prev - 0.25, 0.75));
  const handleResetZoom = () => setZoomScale(1);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#030708]/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#05080D] border border-accent-cyan/40 shadow-[0_0_60px_rgba(0,0,0,0.9),0_0_30px_rgba(66,217,245,0.2)] overflow-hidden z-10"
        >
          {/* Corner Cyber Brackets */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent-cyan pointer-events-none z-20" />

          {/* Top Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-[#030708]/95 border-b border-accent-cyan/20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shadow-[0_0_10px_rgba(66,217,245,0.25)]">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-accent-cyan uppercase tracking-wider">
                    HACKATHON CERTIFICATE ARCHIVE {"//"} {hackathon.number}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30 text-[10px] font-mono font-bold">
                    {hackathon.achievement}
                  </span>
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-white tracking-wide truncate max-w-md">
                  {hackathon.event}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-typography-muted hover:text-accent-red hover:bg-accent-red/10 border border-transparent hover:border-accent-red/30 transition-all"
              aria-label="Close certificate preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {/* Zoom Controls */}
            <div className="flex items-center justify-between bg-background-navy/60 px-4 py-2 rounded-xl border border-white/10 font-mono text-xs">
              <div className="flex items-center gap-2 text-typography-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-cyan" />
                <span className="text-white font-medium">ORIGINAL CERTIFICATE OF PARTICIPATION</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-white font-mono mr-2">
                  ZOOM: {Math.round(zoomScale * 100)}%
                </span>
                <button
                  onClick={handleZoomOut}
                  disabled={zoomScale <= 0.75}
                  title="Zoom Out"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white disabled:opacity-30 transition-all"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomIn}
                  disabled={zoomScale >= 2.5}
                  title="Zoom In"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white disabled:opacity-30 transition-all"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleResetZoom}
                  title="Reset Zoom"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-typography-muted hover:text-white transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Certificate Image Container */}
            <div className="w-full overflow-hidden rounded-xl border border-accent-cyan/30 bg-black/70 p-2 sm:p-4 flex items-center justify-center">
              <div
                style={{
                  transform: `scale(${zoomScale})`,
                  transformOrigin: "center center",
                  transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="relative w-full aspect-[16/11] max-w-3xl rounded-lg overflow-hidden border border-white/10 shadow-2xl"
              >
                <Image
                  src={hackathon.certificateImage}
                  alt={`${hackathon.event} Certificate`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 850px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Event Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono text-xs">
              <div className="bg-background-navy/40 p-3 rounded-xl border border-white/5 flex items-center gap-2.5">
                <Building className="w-4 h-4 text-accent-cyan shrink-0" />
                <div>
                  <div className="text-[10px] text-typography-muted">ORGANIZER:</div>
                  <div className="text-white font-medium text-[11px] truncate">
                    {hackathon.organizer}
                  </div>
                </div>
              </div>

              <div className="bg-background-navy/40 p-3 rounded-xl border border-white/5 flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-accent-cyan shrink-0" />
                <div>
                  <div className="text-[10px] text-typography-muted">LOCATION:</div>
                  <div className="text-white font-medium text-[11px]">{hackathon.location}</div>
                </div>
              </div>

              <div className="bg-background-navy/40 p-3 rounded-xl border border-white/5 flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-accent-cyan shrink-0" />
                <div>
                  <div className="text-[10px] text-typography-muted">DATE HELD:</div>
                  <div className="text-accent-cyan font-medium text-[11px]">
                    {hackathon.dateRange}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-5 py-3.5 bg-[#030708]/95 border-t border-accent-cyan/20 flex items-center justify-between">
            <span className="font-mono text-[11px] text-typography-muted">
              TEAM: <span className="text-white font-bold">{hackathon.team}</span>
            </span>
            <div className="flex items-center gap-2">
              <a
                href={hackathon.project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <HoloButton
                  variant="primary"
                  size="sm"
                  glow
                  icon={<ExternalLink className="w-3.5 h-3.5" />}
                >
                  View {hackathon.project.name}
                </HoloButton>
              </a>
              <HoloButton variant="outline" size="sm" onClick={onClose}>
                Close
              </HoloButton>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
