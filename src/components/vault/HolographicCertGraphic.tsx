"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ShieldCheck, Award, CheckCircle2, Sparkles } from "lucide-react";
import { CertificateItem } from "@/data/certifications";

interface HolographicCertGraphicProps {
  certificate: CertificateItem;
  className?: string;
  zoomScale?: number;
}

export function HolographicCertGraphic({
  certificate,
  className = "",
  zoomScale = 1,
}: HolographicCertGraphicProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const isEmerald = certificate.accent === "emerald";
  const isRed = certificate.accent === "red";
  const accentBorderColor = isRed
    ? "border-[#FF303B]/60"
    : isEmerald
    ? "border-[#00FF88]/60"
    : "border-[#42D9F5]/60";
  const accentTextColor = isRed
    ? "text-[#FF303B]"
    : isEmerald
    ? "text-[#00FF88]"
    : "text-[#42D9F5]";
  const accentGlow = isRed
    ? "rgba(255,48,59,0.3)"
    : isEmerald
    ? "rgba(0,255,136,0.3)"
    : "rgba(66,217,245,0.3)";

  const hasRealImage = Boolean(certificate.image && !imageFailed);

  // If real certificate image is available
  if (hasRealImage && certificate.image) {
    return (
      <div
        style={{
          transform: `scale(${zoomScale})`,
          transformOrigin: "center center",
          transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
        className={`relative w-full aspect-[16/11] bg-[#05080D] rounded-xl border-2 ${accentBorderColor} overflow-hidden flex items-center justify-center select-none shadow-[0_0_30px_${accentGlow}] ${className}`}
      >
        {/* Certificate Actual Image */}
        <div className="relative w-full h-full">
          <Image
            src={certificate.image}
            alt={certificate.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain p-1 rounded-lg"
            priority={false}
            onError={() => setImageFailed(true)}
          />
        </div>

        {/* Holographic Edge Brackets */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-accent-cyan pointer-events-none" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-accent-cyan pointer-events-none" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-accent-cyan pointer-events-none" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-accent-cyan pointer-events-none" />

        {/* Top-Right Authenticity Stamp */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background-midnight/90 border border-accent-cyan/40 text-accent-cyan font-mono text-[10px] font-bold backdrop-blur-md shadow-[0_0_10px_rgba(0,255,136,0.3)]">
          <ShieldCheck className="w-3 h-3 text-accent-cyan" />
          <span>{certificate.status}</span>
        </div>

        {/* Bottom Banner with Issuer & Date */}
        <div className="absolute bottom-0 inset-x-0 bg-background-midnight/90 backdrop-blur-md px-3 py-1.5 border-t border-white/10 flex items-center justify-between font-mono text-[10px] text-typography-muted">
          <span className="truncate max-w-[65%] text-white font-medium">
            {certificate.issuer}
          </span>
          <span className="text-accent-cyan font-semibold">{certificate.issueDate}</span>
        </div>
      </div>
    );
  }

  // Fallback: Cryptographic SVG Holographic Canvas
  return (
    <div
      style={{
        transform: `scale(${zoomScale})`,
        transformOrigin: "center center",
        transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={`relative w-full aspect-[16/10] bg-[#05080D] rounded-xl border-2 ${accentBorderColor} overflow-hidden flex flex-col justify-between p-5 sm:p-7 select-none shadow-[0_0_35px_${accentGlow}] ${className}`}
    >
      {/* Background Guilloche Cyber Grid Pattern */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 50%, rgba(66,217,245,0.2) 0%, transparent 70%),
            linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "100% 100%, 20px 20px, 20px 20px",
        }}
      />

      {/* Security Hologram Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none">
        <Award className="w-64 h-64 text-white" />
      </div>

      {/* Holographic Border Inset Frame */}
      <div className="absolute inset-2 sm:inset-3 border border-white/10 rounded-lg pointer-events-none" />
      <div className="absolute inset-3 sm:inset-4 border border-dashed border-accent-cyan/25 rounded-md pointer-events-none" />

      {/* Top Header: Organization & Credential Type */}
      <div className="relative z-10 flex items-start justify-between gap-4 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-background-navy/80 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shadow-[0_0_12px_rgba(0,255,136,0.25)]">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="font-mono text-[10px] text-typography-muted uppercase tracking-widest flex items-center gap-1.5">
              <span>ISSUED BY</span>
              <span className="w-1 h-1 rounded-full bg-accent-cyan" />
              <span className="text-white font-semibold">{certificate.issuer}</span>
            </div>
            <h4 className="font-display text-xs sm:text-sm font-bold text-white tracking-wide">
              OFFICIAL CERTIFICATE
            </h4>
          </div>
        </div>

        {/* Security Stamp / Badge */}
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan font-mono text-[10px] font-bold shadow-[0_0_10px_rgba(0,255,136,0.2)]">
            <ShieldCheck className="w-3 h-3 text-accent-cyan" />
            <span>{certificate.status}</span>
          </div>
          <span className="font-mono text-[9px] text-typography-muted mt-0.5">
            VERIFIED CREDENTIAL
          </span>
        </div>
      </div>

      {/* Centre Body: Recipient & Certificate Name */}
      <div className="relative z-10 my-auto text-center space-y-2 py-3">
        <span className="font-mono text-[10px] uppercase tracking-widest text-typography-muted">
          THIS IS PROUDLY PRESENTED TO
        </span>
        <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-accent-cyan to-white tracking-tight drop-shadow-[0_0_20px_rgba(0,255,136,0.3)]">
          AKSHATH CH
        </h2>
        <div className="h-0.5 w-24 mx-auto bg-gradient-to-r from-transparent via-accent-cyan to-transparent my-1" />
        <h3 className="font-display text-sm sm:text-base lg:text-lg font-bold text-white max-w-lg mx-auto leading-snug">
          {certificate.name}
        </h3>
        <p className="font-sans text-[11px] sm:text-xs text-typography-secondary max-w-md mx-auto line-clamp-2">
          {certificate.description}
        </p>
      </div>

      {/* Footer: Credential ID, Verification QR, and Issue Date */}
      <div className="relative z-10 flex items-end justify-between border-t border-white/10 pt-3 gap-3 font-mono text-[10px]">
        {/* Left: Issue Date & Category */}
        <div className="space-y-0.5">
          <div className="text-typography-muted">
            ISSUE DATE: <span className="text-white font-medium">{certificate.issueDate}</span>
          </div>
          <div className="text-typography-muted">
            CATEGORY: <span className={accentTextColor}>{certificate.category}</span>
          </div>
        </div>

        {/* Center: Security Seal Icon */}
        <div className="hidden sm:flex flex-col items-center">
          <div className="w-10 h-10 rounded-full border border-accent-cyan/40 bg-accent-cyan/10 flex items-center justify-center shadow-[0_0_15px_rgba(0,255,136,0.25)]">
            <CheckCircle2 className="w-5 h-5 text-accent-cyan" />
          </div>
          <span className="text-[8px] text-typography-muted uppercase tracking-wider mt-1">
            DIGITAL SEAL
          </span>
        </div>

        {/* Right: Credential ID */}
        <div className="text-right space-y-0.5">
          <div className="text-typography-muted">CREDENTIAL ID:</div>
          <div className="text-accent-cyan font-bold font-mono tracking-wider bg-background-navy/60 px-2 py-0.5 rounded border border-accent-cyan/30 inline-block">
            {certificate.credentialId}
          </div>
        </div>
      </div>
    </div>
  );
}
