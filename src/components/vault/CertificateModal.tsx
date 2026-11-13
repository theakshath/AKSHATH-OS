"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Copy,
  Check,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ShieldCheck,
  Award,
  Calendar,
  Building,
  Hash,
  Layers,
  Sparkles,
} from "lucide-react";
import { CertificateItem } from "@/data/certifications";
import { HolographicCertGraphic } from "./HolographicCertGraphic";
import { HoloButton } from "@/components/ui/HoloButton";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const [zoomScale, setZoomScale] = useState(1);
  const [copied, setCopied] = useState(false);

  // Reset zoom on open
  useEffect(() => {
    setZoomScale(1);
    setCopied(false);
  }, [certificate]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!certificate) return null;

  const handleCopyId = () => {
    navigator.clipboard.writeText(certificate.credentialId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.25, 2.5));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => Math.max(prev - 0.25, 0.75));
  };

  const handleResetZoom = () => {
    setZoomScale(1);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background-midnight/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-[#030708] border border-accent-cyan/40 shadow-[0_0_60px_rgba(0,0,0,0.9),0_0_30px_rgba(0,255,136,0.2)] overflow-hidden z-10"
        >
          {/* Corner Cyber Brackets */}
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent-cyan pointer-events-none z-20" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent-cyan pointer-events-none z-20" />

          {/* Modal Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-background-midnight/95 border-b border-accent-cyan/20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shadow-[0_0_10px_rgba(0,255,136,0.25)]">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-accent-cyan uppercase tracking-wider">
                    CERTIFICATE VAULT {"//"} {certificate.number}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30 text-[10px] font-mono font-bold">
                    {certificate.status}
                  </span>
                </div>
                <h3 className="font-display text-sm sm:text-base font-bold text-white tracking-wide truncate max-w-md">
                  {certificate.name}
                </h3>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-typography-muted hover:text-accent-red hover:bg-accent-red/10 border border-transparent hover:border-accent-red/30 transition-all"
              aria-label="Close certificate preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scrollable Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            {/* Zoom Controls Bar */}
            <div className="flex items-center justify-between bg-background-navy/60 px-4 py-2.5 rounded-xl border border-white/10 font-mono text-xs">
              <div className="flex items-center gap-2 text-typography-muted">
                <Sparkles className="w-3.5 h-3.5 text-accent-cyan" />
                <span>INTERACTIVE CREDENTIAL PREVIEW</span>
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

            {/* Interactive Zoomable Certificate Container */}
            <div className="w-full overflow-hidden rounded-xl border border-accent-cyan/20 bg-black/60 p-2 sm:p-4 flex items-center justify-center">
              <HolographicCertGraphic certificate={certificate} zoomScale={zoomScale} />
            </div>

            {/* Certificate Metadata Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              {/* Left Column: Organization, Date, and ID */}
              <div className="space-y-3 bg-background-navy/40 p-4 rounded-xl border border-white/10">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-typography-muted flex items-center gap-1.5">
                    <Building className="w-3.5 h-3.5 text-accent-cyan" />
                    Issuing Organization:
                  </span>
                  <span className="text-white font-semibold">{certificate.issuer}</span>
                </div>

                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-typography-muted flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-accent-cyan" />
                    Issue Date:
                  </span>
                  <span className="text-white font-medium">{certificate.issueDate}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-typography-muted flex items-center gap-1.5">
                    <Hash className="w-3.5 h-3.5 text-accent-cyan" />
                    Credential ID:
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-accent-cyan font-bold bg-black/50 px-2 py-0.5 rounded border border-accent-cyan/30">
                      {certificate.credentialId}
                    </span>
                    <button
                      onClick={handleCopyId}
                      title="Copy Credential ID"
                      className="p-1 rounded bg-white/5 hover:bg-white/15 text-typography-muted hover:text-white transition-colors"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-accent-cyan" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Category, Skills & Verified Status */}
              <div className="space-y-3 bg-background-navy/40 p-4 rounded-xl border border-white/10">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-typography-muted flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-accent-cyan" />
                    Specialization:
                  </span>
                  <span className="text-accent-cyan font-semibold">{certificate.category}</span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-typography-muted block">Competencies Verified:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {certificate.skillsCovered.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white text-[11px]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Comprehensive Description */}
            <div className="bg-background-midnight/80 p-4 rounded-xl border border-accent-cyan/15 space-y-1.5">
              <span className="font-mono text-xs text-accent-cyan font-bold uppercase tracking-wider">
                {"//"} Credential Scope & Rationale
              </span>
              <p className="font-sans text-xs sm:text-sm text-typography-secondary leading-relaxed">
                {certificate.description}
              </p>
            </div>
          </div>

          {/* Modal Footer Controls */}
          <div className="px-5 py-3.5 bg-background-midnight/95 border-t border-accent-cyan/20 flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-typography-muted flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-accent-cyan" />
              <span>CRYPTOGRAPHICALLY SEALED {"//"} VERIFIABLE CREDENTIAL</span>
            </span>

            <div className="flex items-center gap-3">
              {certificate.verificationUrl && (
                <a
                  href={certificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <HoloButton
                    variant="primary"
                    size="sm"
                    glow
                    icon={<ExternalLink className="w-3.5 h-3.5" />}
                  >
                    Verify on Official Site
                  </HoloButton>
                </a>
              )}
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
