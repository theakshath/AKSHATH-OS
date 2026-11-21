"use client";

import React, { useState } from "react";
import {
  X,
  Shield,
  Key,
  Lock,
  Mail,
  ExternalLink,
  CheckCircle2,
  Clock,
  RefreshCw,
  Archive,
  Eye,
  Filter,
} from "lucide-react";
import { CollaborationSubmission } from "@/types/collaboration";

interface AdminConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AdminConsoleModal({ isOpen, onClose }: AdminConsoleModalProps) {
  const [passkey, setPasskey] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [submissions, setSubmissions] = useState<CollaborationSubmission[]>([]);
  const [stats, setStats] = useState<{
    total: number;
    new: number;
    reviewed: number;
    contacted: number;
    archived: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/collaboration/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminKey: passkey }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.error || "Authentication failed. Invalid owner passkey.");
        setIsLoading(false);
        return;
      }

      setSubmissions(data.submissions || []);
      setStats(data.stats || null);
      setIsAuthenticated(true);
      setIsLoading(false);
    } catch {
      setAuthError("Failed to connect to authentication gateway.");
      setIsLoading(false);
    }
  };

  const handleStatusChange = async (
    id: string,
    newStatus: "new" | "reviewed" | "contacted" | "archived"
  ) => {
    try {
      const res = await fetch("/api/collaboration/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminKey: passkey,
          id,
          status: newStatus,
        }),
      });

      const data = await res.json();
      if (data.success) {
        // Update local state
        setSubmissions((prev) =>
          prev.map((sub) => (sub.id === id ? { ...sub, status: newStatus } : sub))
        );
      }
    } catch (err) {
      console.error("Failed to update status:", err);
    }
  };

  const filtered = submissions.filter((s) => {
    if (filterStatus === "all") return true;
    return s.status === filterStatus;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-background-midnight/95 border border-accent-cyan/35 shadow-[0_0_50px_rgba(66,217,245,0.15)] overflow-hidden">
        {/* Ambient Top Glow Line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-background-navy/80 border-b border-accent-cyan/20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display font-bold text-white text-base sm:text-lg">
                  OWNER PROPOSAL REVIEW CONSOLE
                </h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-red/20 text-accent-red border border-accent-red/40 font-semibold">
                  RESTRICTED ACCESS
                </span>
              </div>
              <p className="font-mono text-[11px] text-typography-muted">
                Encrypted submission inbox for Akshath CH
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-typography-secondary hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-accent-cyan" />
          </button>
        </div>

        {/* Content Viewport */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {!isAuthenticated ? (
            /* AUTHENTICATION PROMPT */
            <div className="max-w-md mx-auto py-8 text-center space-y-6">
              <div className="w-14 h-14 mx-auto rounded-full bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan shadow-[0_0_20px_rgba(66,217,245,0.2)]">
                <Lock className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <h4 className="font-display text-lg font-bold text-white">
                  Authenticate Owner Access
                </h4>
                <p className="font-mono text-xs text-typography-muted">
                  Submissions are private and protected from public inspection. Enter your owner passkey to access the inbox.
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded-lg bg-accent-red/15 border border-accent-red/30 text-xs font-mono text-accent-red">
                  {authError}
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-3 text-left">
                <div>
                  <label className="block text-xs font-mono text-typography-secondary mb-1">
                    Owner Security Passkey
                  </label>
                  <div className="relative">
                    <Key className="w-4 h-4 text-accent-cyan absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      placeholder="Enter passkey..."
                      value={passkey}
                      onChange={(e) => setPasskey(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2.5 rounded-lg bg-background-navy border border-white/15 text-white font-mono text-xs focus:border-accent-cyan focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-accent-cyan text-background-midnight font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-all shadow-[0_0_15px_rgba(66,217,245,0.2)] disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Verifying Passkey...</span>
                    </>
                  ) : (
                    <span>Unlock Submissions Console</span>
                  )}
                </button>
              </form>

              <div className="p-3 rounded-lg bg-background-navy/50 border border-white/10 text-[11px] font-mono text-typography-muted text-left">
                <span className="text-accent-cyan font-bold block mb-0.5">Telemetry Note:</span>
                Default development passkey: <code className="text-white">akshath-admin-2026</code> (configurable via <code className="text-white">COLLAB_ADMIN_KEY</code>).
              </div>
            </div>
          ) : (
            /* AUTHENTICATED REVIEW DASHBOARD */
            <div className="space-y-6">
              {/* Stats Bar */}
              {stats && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  <div className="p-3 rounded-xl bg-background-navy/60 border border-white/10 text-center">
                    <span className="text-[10px] font-mono text-typography-muted block">TOTAL</span>
                    <span className="font-display text-xl font-bold text-white">{stats.total}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-background-navy/60 border border-accent-cyan/30 text-center">
                    <span className="text-[10px] font-mono text-accent-cyan block">NEW</span>
                    <span className="font-display text-xl font-bold text-accent-cyan">{stats.new}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-background-navy/60 border border-white/10 text-center">
                    <span className="text-[10px] font-mono text-typography-muted block">REVIEWED</span>
                    <span className="font-display text-xl font-bold text-white">{stats.reviewed}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-background-navy/60 border border-emerald-500/30 text-center">
                    <span className="text-[10px] font-mono text-emerald-400 block">CONTACTED</span>
                    <span className="font-display text-xl font-bold text-emerald-400">{stats.contacted}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-background-navy/60 border border-white/10 text-center">
                    <span className="text-[10px] font-mono text-typography-muted block">ARCHIVED</span>
                    <span className="font-display text-xl font-bold text-typography-muted">{stats.archived}</span>
                  </div>
                </div>
              )}

              {/* Filter Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-white/10">
                <span className="text-xs font-mono text-typography-muted mr-2 flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5 text-accent-cyan" />
                  <span>Filter:</span>
                </span>
                {["all", "new", "reviewed", "contacted", "archived"].map((st) => (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    className={`px-3 py-1 rounded-md text-xs font-mono capitalize transition-all ${
                      filterStatus === st
                        ? "bg-accent-cyan text-background-midnight font-bold"
                        : "bg-background-navy/60 text-typography-secondary hover:text-white"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Submissions List */}
              {filtered.length === 0 ? (
                <div className="py-12 text-center space-y-2">
                  <Clock className="w-8 h-8 mx-auto text-typography-muted" />
                  <p className="font-mono text-xs text-typography-secondary">
                    No collaboration proposals found in this status view.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filtered.map((sub) => (
                    <div
                      key={sub.id}
                      className="p-5 rounded-xl bg-background-navy/40 border border-white/10 hover:border-accent-cyan/30 space-y-3 transition-all"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-white text-sm">
                            {sub.fullName}
                          </span>
                          <span className="text-xs font-mono text-typography-muted">
                            &lt;{sub.email}&gt;
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30">
                            {sub.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize ${
                              sub.status === "new"
                                ? "bg-accent-cyan/20 text-accent-cyan"
                                : sub.status === "contacted"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : "bg-white/10 text-typography-secondary"
                            }`}
                          >
                            {sub.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-display font-bold text-accent-cyan text-base">
                          {sub.projectTitle}
                        </h4>
                        <p className="text-xs text-typography-secondary leading-relaxed whitespace-pre-wrap">
                          {sub.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono text-typography-muted pt-2 border-t border-white/10">
                        <div>
                          <span>Skills Required: </span>
                          <strong className="text-white font-normal">{sub.requiredSkills}</strong>
                        </div>
                        <div>
                          <span>Timeline: </span>
                          <strong className="text-white font-normal">{sub.expectedTimeline}</strong>
                        </div>
                        {sub.portfolioUrl && (
                          <div className="sm:col-span-2">
                            <span>Link: </span>
                            <a
                              href={sub.portfolioUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent-cyan hover:underline inline-flex items-center gap-1"
                            >
                              <span>{sub.portfolioUrl}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        )}
                        <div className="sm:col-span-2 text-[10px] text-typography-muted">
                          Submitted: {new Date(sub.createdAt).toLocaleString()} • ID: {sub.id}
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/10">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-mono text-typography-muted mr-1">
                            Set Status:
                          </span>
                          {(["reviewed", "contacted", "archived"] as const).map((st) => (
                            <button
                              key={st}
                              onClick={() => handleStatusChange(sub.id, st)}
                              disabled={sub.status === st}
                              className={`px-2 py-0.5 rounded text-[10px] font-mono capitalize transition-all ${
                                sub.status === st
                                  ? "bg-white/10 text-typography-muted cursor-not-allowed"
                                  : "bg-background-midnight hover:bg-accent-cyan/15 text-typography-secondary hover:text-white border border-white/10"
                              }`}
                            >
                              {st}
                            </button>
                          ))}
                        </div>

                        <a
                          href={`mailto:${sub.email}?subject=Collaboration%20Proposal:%20${encodeURIComponent(
                            sub.projectTitle
                          )}%20via%20AKSHATH.OS`}
                          className="flex items-center gap-1 px-3 py-1 rounded bg-accent-cyan/15 text-accent-cyan hover:bg-accent-cyan/25 border border-accent-cyan/40 text-xs font-mono transition-all"
                        >
                          <Mail className="w-3 h-3" />
                          <span>Reply via Email</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
