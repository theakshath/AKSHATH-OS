"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Download,
  Printer,
  ExternalLink,
  RefreshCw,
  FileText,
  AlertTriangle,
  ZoomIn,
  ZoomOut,
  Maximize2,
  CheckCircle2,
} from "lucide-react";
import { HoloButton } from "@/components/ui/HoloButton";

interface ResumeViewerProps {
  pdfUrl?: string;
  downloadFilename?: string;
}

export function ResumeViewer({
  pdfUrl = "/resume.pdf",
  downloadFilename = "Akshath_CH_Resume.pdf",
}: ResumeViewerProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [isCopied, setIsCopied] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Check if PDF is reachable on mount
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    setLoadError(false);

    fetch(pdfUrl, { method: "HEAD" })
      .then((res) => {
        if (!isMounted) return;
        if (!res.ok) {
          setLoadError(true);
          setIsLoading(false);
        } else {
          // File exists
          setLoadError(false);
        }
      })
      .catch(() => {
        if (!isMounted) return;
        setLoadError(true);
        setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [pdfUrl]);

  // Handle iframe load
  const handleIframeLoad = () => {
    setIsLoading(false);
  };

  // Handle iframe error
  const handleIframeError = () => {
    setIsLoading(false);
    setLoadError(true);
  };

  // Retry loading
  const handleRetry = () => {
    setIsLoading(true);
    setLoadError(false);
    if (iframeRef.current) {
      iframeRef.current.src = `${pdfUrl}?t=${Date.now()}`;
    }
  };

  // Handle Print
  const handlePrint = () => {
    try {
      if (iframeRef.current && iframeRef.current.contentWindow) {
        iframeRef.current.contentWindow.focus();
        iframeRef.current.contentWindow.print();
      } else {
        // Fallback: open print window
        const printWindow = window.open(pdfUrl, "_blank");
        if (printWindow) {
          printWindow.focus();
          printWindow.onload = () => printWindow.print();
        }
      }
    } catch {
      // Cross-origin or sandbox print fallback
      window.open(pdfUrl, "_blank");
    }
  };

  // Handle Copy Link
  const handleCopyLink = () => {
    const fullUrl = `${window.location.origin}${pdfUrl}`;
    navigator.clipboard.writeText(fullUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full rounded-2xl bg-background-midnight/90 border border-accent-cyan/25 overflow-hidden shadow-[0_0_30px_rgba(66,217,245,0.08)]">
      {/* Top Holographic Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-background-navy/60 border-b border-accent-cyan/20 backdrop-blur-md">
        {/* Left: Document Metadata */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-accent-cyan/15 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-semibold text-white tracking-wide">
                Akshath_CH_Resume.pdf
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30">
                OFFICIAL
              </span>
            </div>
            <p className="font-mono text-[11px] text-typography-muted">
              PDF Document • Verified Profile Export
            </p>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Zoom Controls */}
          <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-background-midnight/80 border border-white/10 text-typography-secondary text-xs font-mono">
            <button
              onClick={() => setZoomLevel((z) => Math.max(75, z - 15))}
              className="p-1 hover:text-white transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1 text-[11px] text-accent-cyan">{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel((z) => Math.min(150, z + 15))}
              className="p-1 hover:text-white transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Print Button */}
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-navy/70 border border-white/15 text-typography-secondary hover:text-white hover:border-accent-cyan/40 text-xs font-mono transition-all"
            title="Print Resume"
          >
            <Printer className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="hidden sm:inline">Print</span>
          </button>

          {/* Open in New Window */}
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background-navy/70 border border-white/15 text-typography-secondary hover:text-white hover:border-accent-cyan/40 text-xs font-mono transition-all"
            title="Open PDF in new tab"
          >
            <ExternalLink className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="hidden sm:inline">Open</span>
          </a>

          {/* Primary Download Button */}
          <a
            href={pdfUrl}
            download={downloadFilename}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/50 text-accent-cyan font-mono text-xs font-semibold shadow-[0_0_15px_rgba(66,217,245,0.2)] transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Main PDF View Area */}
      <div className="relative flex-1 min-h-[500px] md:min-h-[620px] bg-[#0d131f] flex items-center justify-center overflow-auto p-2 sm:p-4">
        {/* Loading Overlay */}
        {isLoading && !loadError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background-midnight/90 backdrop-blur-sm gap-3">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full border-2 border-accent-cyan/20 border-t-accent-cyan animate-spin" />
              <div className="absolute inset-2 rounded-full border-2 border-accent-red/20 border-b-accent-red animate-spin [animation-duration:1.5s]" />
            </div>
            <p className="font-mono text-xs text-accent-cyan tracking-wider uppercase">
              Rendering Holographic PDF Viewer...
            </p>
            <span className="text-[11px] font-mono text-typography-muted">
              Fetching official document telemetry
            </span>
          </div>
        )}

        {/* Unavailable / Error State */}
        {loadError ? (
          <div className="max-w-md w-full p-6 rounded-2xl bg-background-midnight border border-accent-red/30 shadow-[0_0_30px_rgba(255,48,59,0.1)] text-center space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-accent-red/15 border border-accent-red/40 flex items-center justify-center text-accent-red">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="font-display font-semibold text-white text-base">
                Resume PDF Stream Interrupted
              </h4>
              <p className="font-mono text-xs text-typography-secondary">
                The embedded preview could not be displayed directly inside this browser frame. You can download or view the verified PDF directly.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 pt-2">
              <button
                onClick={handleRetry}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-background-navy border border-white/20 text-xs font-mono text-white hover:border-accent-cyan/50 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Retry Viewer
              </button>
              <a
                href={pdfUrl}
                download={downloadFilename}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-accent-cyan text-background-midnight text-xs font-mono font-bold hover:bg-accent-cyan/90 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Direct Download
              </a>
            </div>
          </div>
        ) : (
          /* Actual Embedded PDF */
          <div
            className="w-full h-full flex items-center justify-center transition-transform duration-200"
            style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
          >
            <iframe
              ref={iframeRef}
              src={`${pdfUrl}#toolbar=0&navpanes=0`}
              title="Akshath CH - Official Resume PDF"
              className="w-full h-[540px] md:h-[650px] rounded-xl border border-white/10 bg-white shadow-2xl"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
            />
          </div>
        )}
      </div>

      {/* Bottom Status & Direct Verification Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-background-navy/80 border-t border-accent-cyan/15 text-xs font-mono text-typography-muted">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Status: Verified Official Document</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={handleCopyLink}
            className="text-[11px] text-typography-secondary hover:text-accent-cyan transition-colors"
          >
            {isCopied ? "Link Copied!" : "Copy PDF Link"}
          </button>
          <span>•</span>
          <span className="text-[11px] text-typography-muted">
            Target: Creative Frontend & Web Systems
          </span>
        </div>
      </div>
    </div>
  );
}
