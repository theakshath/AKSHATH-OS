"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  ExternalLink,
  ShieldCheck,
  Eye,
  Calendar,
  Building,
  Hash,
  Sparkles,
} from "lucide-react";
import { CertificateItem } from "@/data/certifications";
import { HolographicCertGraphic } from "./HolographicCertGraphic";
import { HoloButton } from "@/components/ui/HoloButton";

interface CertificateCardProps {
  certificate: CertificateItem;
  onSelect: (cert: CertificateItem) => void;
}

export function CertificateCard({ certificate, onSelect }: CertificateCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const isRed = certificate.accent === "red";
  const isEmerald = certificate.accent === "emerald";
  const accentBorder = isRed
    ? "group-hover:border-[#FF303B]/70 group-hover:shadow-[0_0_30px_rgba(255,48,59,0.25)]"
    : isEmerald
    ? "group-hover:border-[#00FF88]/70 group-hover:shadow-[0_0_30px_rgba(0,255,136,0.25)]"
    : "group-hover:border-[#42D9F5]/70 group-hover:shadow-[0_0_30px_rgba(66,217,245,0.25)]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6, scale: 1.015 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col justify-between rounded-2xl bg-[#030708]/90 border border-accent-cyan/25 backdrop-blur-xl p-5 overflow-hidden transition-all duration-300 hover:bg-[#050B10]"
    >
      {/* Corner Cyber Brackets */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-accent-cyan/40 group-hover:border-accent-cyan transition-colors" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-accent-cyan/40 group-hover:border-accent-cyan transition-colors" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-accent-cyan/40 group-hover:border-accent-cyan transition-colors" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-accent-cyan/40 group-hover:border-accent-cyan transition-colors" />

      {/* Top Meta Bar: Certificate Index, Category & Verified Badge */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3 mb-4 font-mono text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-accent-cyan">
            {"//"} {certificate.number}
          </span>
          <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-typography-muted text-[11px]">
            {certificate.category}
          </span>
        </div>

        <div className="flex items-center gap-1 text-[11px] font-bold text-accent-cyan">
          <ShieldCheck className="w-3.5 h-3.5 text-accent-cyan" />
          <span>{certificate.status}</span>
        </div>
      </div>

      {/* Interactive Certificate Preview Graphic */}
      <div
        onClick={() => onSelect(certificate)}
        className="relative cursor-pointer rounded-xl overflow-hidden border border-accent-cyan/30 bg-black/40 mb-4 transition-transform duration-300 group-hover:scale-[1.01]"
      >
        <HolographicCertGraphic certificate={certificate} />
        
        {/* Hover Inspect Overlay */}
        <div className="absolute inset-0 bg-background-midnight/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity duration-300 z-20">
          <div className="px-3 py-1.5 rounded-lg bg-accent-cyan/20 border border-accent-cyan text-accent-cyan font-mono text-xs font-bold flex items-center gap-1.5 shadow-[0_0_15px_rgba(0,255,136,0.4)]">
            <Eye className="w-3.5 h-3.5" />
            <span>Click to Inspect & Zoom</span>
          </div>
        </div>
      </div>

      {/* Certificate Details */}
      <div className="space-y-3 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-display text-base font-bold text-white group-hover:text-accent-cyan transition-colors line-clamp-1">
            {certificate.name}
          </h3>
          <div className="flex items-center gap-1.5 text-xs font-mono text-typography-muted mt-1">
            <Building className="w-3 h-3 text-accent-cyan" />
            <span>{certificate.issuer}</span>
          </div>
        </div>

        {/* Credential ID & Issue Date */}
        <div className="bg-background-navy/40 rounded-xl p-3 border border-white/5 space-y-2 font-mono text-xs">
          <div className="flex items-center justify-between">
            <span className="text-typography-muted flex items-center gap-1">
              <Calendar className="w-3 h-3 text-accent-cyan" />
              Issued:
            </span>
            <span className="text-white font-medium">{certificate.issueDate}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-typography-muted flex items-center gap-1">
              <Hash className="w-3 h-3 text-accent-cyan" />
              Credential ID:
            </span>
            <span className="text-accent-cyan font-bold bg-black/60 px-2 py-0.5 rounded border border-accent-cyan/20 text-[11px]">
              {certificate.credentialId}
            </span>
          </div>
        </div>

        {/* Skills Tag Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {certificate.skillsCovered.slice(0, 3).map((skill, sIdx) => (
            <span
              key={sIdx}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/5 border border-white/10 text-typography-secondary"
            >
              {skill}
            </span>
          ))}
          {certificate.skillsCovered.length > 3 && (
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan">
              +{certificate.skillsCovered.length - 3} more
            </span>
          )}
        </div>

        {/* Action Controls */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <button
            onClick={() => onSelect(certificate)}
            className="flex-1 py-2 px-3 rounded-xl bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-[0_0_12px_rgba(0,255,136,0.15)] hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Certificate</span>
          </button>

          {certificate.verificationUrl && (
            <a
              href={certificate.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-typography-muted hover:text-white transition-all"
              title="Official Verification Link"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
