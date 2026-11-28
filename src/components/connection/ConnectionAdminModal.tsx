"use client";

import React, { useState } from "react";
import {
  X,
  Lock,
  Key,
  Shield,
  RefreshCw,
  FileText,
  Save,
  CheckCircle2,
  Paperclip,
  Archive,
} from "lucide-react";
import {
  ConnectionInquiryRecord,
  InquiryStatus,
} from "@/types/connection";
import { CONNECTION_MODES } from "@/data/connection";

interface ConnectionAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const STATUS_OPTIONS: { value: InquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "reviewed", label: "Reviewed" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
  { value: "archived", label: "Archived" },
];

export function ConnectionAdminModal({
  isOpen,
  onClose,
}: ConnectionAdminModalProps) {
  const [passkey, setPasskey] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [inquiries, setInquiries] = useState<ConnectionInquiryRecord[]>([]);
  const [stats, setStats] = useState<{
    total: number;
    new: number;
    reviewed: number;
    inProgress: number;
    completed: number;
    archived: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [modeFilter, setModeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedNoticeId, setSavedNoticeId] = useState<string | null>(null);

  if (!isOpen) return null;

  const fetchInbox = async (keyToUse: string) => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const res = await fetch("/api/connection/admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ adminKey: keyToUse }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setAuthError(data.error || "Authentication failed.");
        setIsLoading(false);
        return;
      }

      const list = (data.inquiries || []) as ConnectionInquiryRecord[];
      setInquiries(list);
      setStats(data.stats || null);
      const initialNotes: Record<string, string> = {};
      list.forEach((item) => {
        initialNotes[item.id] = item.privateNotes || "";
      });
      setNoteDrafts(initialNotes);
      setIsAuthenticated(true);
      setIsLoading(false);
    } catch {
      setAuthError("Unable to reach admin inbox endpoint.");
      setIsLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchInbox(passkey);
  };

  const handleUpdate = async (
    id: string,
    updates: { status?: InquiryStatus; privateNotes?: string }
  ) => {
    setSavingId(id);
    try {
      const res = await fetch("/api/connection/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminKey: passkey,
          id,
          ...updates,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success && data.inquiry) {
        setInquiries((prev) =>
          prev.map((item) => (item.id === id ? data.inquiry : item))
        );
        setSavedNoticeId(id);
        setTimeout(() => setSavedNoticeId(null), 2000);
      }
    } finally {
      setSavingId(null);
    }
  };

  const filtered = inquiries.filter((item) => {
    const mOk = modeFilter === "all" || item.mode === modeFilter;
    const sOk = statusFilter === "all" || item.status === statusFilter;
    return mOk && sOk;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Private Admin Inbox"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-background-midnight/95 border border-accent-cyan/35 shadow-[0_0_50px_rgba(66,217,245,0.15)] overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />

        {/* Header */}
        <div className="shrink-0 flex items-center justify-between px-5 py-4 bg-[#102338]/70 border-b border-accent-cyan/20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-base tracking-wide">
                CONNECTION CENTER // PRIVATE ADMIN INBOX
              </h3>
              <p className="font-mono text-[11px] text-[#C5D0DA]">
                Authenticated owner console for inquiries, project briefs &amp; notes
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin inbox"
            className="p-2 rounded-lg bg-background-midnight border border-white/15 text-[#C5D0DA] hover:text-white hover:border-accent-cyan/40 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 space-y-6">
          {!isAuthenticated ? (
            <form
              onSubmit={handleLogin}
              className="max-w-md mx-auto py-8 space-y-5 text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-accent-cyan/15 border border-accent-cyan/40 flex items-center justify-center text-accent-cyan">
                <Lock className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display text-lg font-bold text-white">
                  Owner Authentication Required
                </h4>
                <p className="font-mono text-xs text-[#C5D0DA]">
                  Enter your server-side admin passkey to inspect visitor inquiries.
                </p>
              </div>

              {authError && (
                <div className="p-3 rounded-lg bg-[#FF303B]/15 border border-[#FF303B]/40 text-xs font-mono text-[#FF303B]">
                  {authError}
                </div>
              )}

              <div className="text-left space-y-1.5">
                <label
                  htmlFor="admin-passkey-input"
                  className="block text-xs font-mono text-white"
                >
                  Admin Passkey
                </label>
                <div className="relative">
                  <Key className="w-4 h-4 text-accent-cyan absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="admin-passkey-input"
                    type="password"
                    required
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    placeholder="Enter passkey..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#05080D] border border-white/15 focus:border-accent-cyan text-white font-mono text-xs focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-2.5 rounded-lg bg-accent-cyan text-[#05080D] font-mono text-xs font-bold hover:bg-accent-cyan/90 transition-colors disabled:opacity-50"
              >
                {isLoading ? "Verifying..." : "Unlock Admin Inbox"}
              </button>
            </form>
          ) : (
            <>
              {/* Stats Strip */}
              {stats && (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  <div className="p-3 rounded-xl bg-[#102338]/50 border border-white/10 text-center">
                    <span className="block font-mono text-lg font-bold text-white">
                      {stats.total}
                    </span>
                    <span className="text-[10px] font-mono text-[#C5D0DA]">TOTAL</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#102338]/50 border border-accent-cyan/30 text-center">
                    <span className="block font-mono text-lg font-bold text-accent-cyan">
                      {stats.new}
                    </span>
                    <span className="text-[10px] font-mono text-[#C5D0DA]">NEW</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#102338]/50 border border-white/10 text-center">
                    <span className="block font-mono text-lg font-bold text-white">
                      {stats.reviewed}
                    </span>
                    <span className="text-[10px] font-mono text-[#C5D0DA]">REVIEWED</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#102338]/50 border border-accent-cyan/30 text-center">
                    <span className="block font-mono text-lg font-bold text-accent-cyan">
                      {stats.inProgress}
                    </span>
                    <span className="text-[10px] font-mono text-[#C5D0DA]">IN PROGRESS</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#102338]/50 border border-emerald-500/30 text-center">
                    <span className="block font-mono text-lg font-bold text-emerald-400">
                      {stats.completed}
                    </span>
                    <span className="text-[10px] font-mono text-[#C5D0DA]">COMPLETED</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#102338]/50 border border-white/10 text-center">
                    <span className="block font-mono text-lg font-bold text-[#C5D0DA]">
                      {stats.archived}
                    </span>
                    <span className="text-[10px] font-mono text-[#C5D0DA]">ARCHIVED</span>
                  </div>
                </div>
              )}

              {/* Filters */}
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-[#102338]/40 border border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Filter by inquiry type"
                    value={modeFilter}
                    onChange={(e) => setModeFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-[#05080D] border border-white/15 text-xs font-mono text-white focus:border-accent-cyan focus:outline-none"
                  >
                    <option value="all">All Inquiry Types</option>
                    {CONNECTION_MODES.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.code}. {m.title}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="Filter by status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-[#05080D] border border-white/15 text-xs font-mono text-white focus:border-accent-cyan focus:outline-none"
                  >
                    <option value="all">All Statuses</option>
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => fetchInbox(passkey)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#05080D] border border-white/15 hover:border-accent-cyan/50 text-xs font-mono text-accent-cyan transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Refresh</span>
                </button>
              </div>

              {/* Inquiry List */}
              {filtered.length === 0 ? (
                <div className="py-12 text-center font-mono text-xs text-[#C5D0DA]">
                  No inquiries match the selected filters.
                </div>
              ) : (
                <div className="space-y-4">
                  {filtered.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 sm:p-5 rounded-xl bg-[#102338]/40 border border-accent-cyan/20 space-y-4"
                    >
                      {/* Top Metadata Row */}
                      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-accent-cyan/15 border border-accent-cyan/35 text-accent-cyan font-mono text-[10px] font-bold uppercase">
                              {item.modeTitle}
                            </span>
                            <span className="font-mono text-[10px] text-[#C5D0DA]">
                              {item.id} • {new Date(item.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <h4 className="font-display font-bold text-white text-base">
                            {item.primaryTitle}
                          </h4>
                          <p className="font-mono text-xs text-accent-cyan">
                            {item.fullName} ({item.email})
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Status for ${item.id}`}
                            value={item.status}
                            disabled={savingId === item.id}
                            onChange={(e) =>
                              handleUpdate(item.id, {
                                status: e.target.value as InquiryStatus,
                              })
                            }
                            className="px-2.5 py-1.5 rounded-lg bg-[#05080D] border border-accent-cyan/30 text-xs font-mono text-white focus:outline-none"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>

                          {item.status !== "archived" && (
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdate(item.id, { status: "archived" })
                              }
                              title="Archive inquiry"
                              className="p-1.5 rounded-lg bg-[#05080D] border border-white/15 hover:border-[#FF303B]/50 text-[#C5D0DA] hover:text-[#FF303B] transition-colors"
                            >
                              <Archive className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Structured Brief Fields */}
                      {Object.keys(item.details || {}).length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                          {Object.entries(item.details).map(([k, v]) => (
                            <div
                              key={k}
                              className="p-2 rounded-lg bg-[#05080D]/60 border border-white/5"
                            >
                              <span className="text-[#C5D0DA]">{k}: </span>
                              <span className="text-white">{v}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Full Brief / Message */}
                      <div className="p-3 rounded-lg bg-[#05080D]/70 border-l-2 border-accent-cyan text-xs font-mono text-[#C5D0DA] whitespace-pre-wrap leading-relaxed">
                        {item.summaryBody}
                      </div>

                      {/* Attachment */}
                      {item.attachment && (
                        <div className="flex items-center justify-between p-2.5 rounded-lg bg-[#05080D]/80 border border-accent-cyan/25 text-xs font-mono">
                          <div className="flex items-center gap-2 text-accent-cyan">
                            <Paperclip className="w-3.5 h-3.5" />
                            <span>{item.attachment.originalName}</span>
                            <span className="text-[#C5D0DA]">
                              ({Math.round(item.attachment.size / 1024)} KB)
                            </span>
                          </div>
                          <a
                            href={`/api/connection/admin?key=${encodeURIComponent(passkey)}&attachment=${encodeURIComponent(item.attachment.storedName)}`}
                            className="flex items-center gap-1 px-2.5 py-1 rounded bg-accent-cyan/15 text-accent-cyan hover:bg-accent-cyan/25 transition-colors"
                          >
                            <FileText className="w-3 h-3" />
                            <span>Download</span>
                          </a>
                        </div>
                      )}

                      {/* Private Notes */}
                      <div className="space-y-1.5 pt-1">
                        <label className="block text-[11px] font-mono text-[#C5D0DA]">
                          Private Notes (Owner Only)
                        </label>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="text"
                            value={noteDrafts[item.id] ?? ""}
                            onChange={(e) =>
                              setNoteDrafts((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                            placeholder="Add private follow-up notes..."
                            className="flex-1 px-3 py-1.5 rounded-lg bg-[#05080D] border border-white/15 focus:border-accent-cyan text-xs font-mono text-white focus:outline-none"
                          />
                          <button
                            type="button"
                            disabled={savingId === item.id}
                            onClick={() =>
                              handleUpdate(item.id, {
                                privateNotes: noteDrafts[item.id] ?? "",
                              })
                            }
                            className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent-cyan/15 hover:bg-accent-cyan/25 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-semibold transition-colors"
                          >
                            {savedNoticeId === item.id ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Saved</span>
                              </>
                            ) : (
                              <>
                                <Save className="w-3.5 h-3.5" />
                                <span>Save Note</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
