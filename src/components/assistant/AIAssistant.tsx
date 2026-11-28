"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Send,
  X,
  RotateCcw,
  Sparkles,
  ExternalLink,
  ChevronDown,
  Terminal,
  FileText,
  Radio,
  Layers,
  ArrowUpRight,
  AlertCircle,
  Minimize2,
} from "lucide-react";

interface MessageLink {
  label: string;
  url: string;
  icon?: "demo" | "github" | "resume" | "contact";
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  source?: "ai" | "knowledge-base";
  suggestedFollowUps?: string[];
  links?: MessageLink[];
}

const SUGGESTED_QUESTIONS = [
  "Tell me about Akshath.",
  "What projects has he developed?",
  "What technologies does he use?",
  "Tell me about SolarVerse.",
  "Explain Disruption Healer.",
  "What is ResumeAI?",
  "How can I contact him?",
];

const INITIAL_MESSAGE: Message = {
  id: "greeting",
  role: "assistant",
  content: `👋 **Welcome to AKSHATH.OS Intelligence Core!**\n\nI am the interactive AI Portfolio Assistant for **Akshath CH**, **Full-Stack Developer & AI Application Developer** based in **Davangere, Karnataka, India**.\n\nAsk me anything about Akshath's background, his full-stack & AI projects, technical stack, or how to connect!`,
  timestamp: "JUST NOW",
  source: "knowledge-base",
  suggestedFollowUps: [
    "Tell me about Akshath.",
    "What projects has he developed?",
    "What technologies does he use?",
  ],
};

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);
  const [errorState, setErrorState] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading, isOpen, isMinimized]);

  // Focus input on open
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 250);
    }
  }, [isOpen, isMinimized]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    setErrorState(null);
    const userMessageId = `user-${Date.now()}`;
    const userMessage: Message = {
      id: userMessageId,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: data.answer || "I could not retrieve an answer for that.",
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        source: data.source || "knowledge-base",
        suggestedFollowUps: data.suggestedFollowUps,
        links: data.links,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      if (!isOpen) {
        setHasUnread(true);
      }
    } catch (err) {
      console.error("Assistant query failed:", err);
      setErrorState("Network transmission anomaly. Retrying via local core...");

      // Client-side grounded fallback if API route was completely unavailable
      const fallbackMsg: Message = {
        id: `fallback-${Date.now()}`,
        role: "assistant",
        content: `**AKSHATH.OS TELEMETRY NOTICE:**\n\nDirect network link was interrupted, but here are the verified core facts:\n\n• **Developer:** Akshath CH (Davangere, Karnataka, India)\n• **Role:** Full-Stack Developer | AI Application Developer | Problem Solver\n• **Flagship Projects:** SolarVerse, Akshath Enterprise Engine, ResumeAI, and Disruption Healer\n\nPlease select one of the suggested prompts below to re-engage.`,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        source: "knowledge-base",
        suggestedFollowUps: [
          "Tell me about Akshath.",
          "What projects has he developed?",
          "What technologies does he use?",
          "How can I contact him?",
        ],
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([
      {
        ...INITIAL_MESSAGE,
        id: `greeting-${Date.now()}`,
        timestamp: "JUST NOW",
      },
    ]);
    setErrorState(null);
  };

  const handleQuestionChipClick = (question: string) => {
    handleSendMessage(question);
  };

  // Helper to render markdown-like formatting with bold and bullet lines
  const renderMessageContent = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, idx) => {
      if (!line.trim()) {
        return <div key={idx} className="h-2" />;
      }

      // Format bold text (**text**)
      const parts = line.split(/(\*\*.*?\*\*|\*.*?\*)/g);
      const formattedParts = parts.map((part, pIdx) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <span key={pIdx} className="font-bold text-white tracking-wide">
              {part.slice(2, -2)}
            </span>
          );
        }
        if (part.startsWith("*") && part.endsWith("*")) {
          return (
            <span key={pIdx} className="italic text-accent-cyan font-medium">
              {part.slice(1, -1)}
            </span>
          );
        }
        return <span key={pIdx}>{part}</span>;
      });

      // Bullet line
      if (line.trim().startsWith("•") || line.trim().startsWith("-")) {
        return (
          <div key={idx} className="flex items-start gap-2 pl-1.5 my-1 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-1.5 shrink-0 shadow-[0_0_6px_#00FF88]" />
            <div className="flex-1 leading-relaxed text-typography-secondary">
              {formattedParts}
            </div>
          </div>
        );
      }

      // Regular line
      return (
        <div key={idx} className="leading-relaxed text-xs sm:text-[13px] text-typography-secondary my-0.5">
          {formattedParts}
        </div>
      );
    });
  };

  return (
    <>
      {/* ========================================================
          FLOATING HOLOGRAPHIC ASSISTANT LAUNCHER (Bottom-Right Dock)
         ======================================================== */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 pointer-events-auto">
        {/* Unread / Ambient Prompt Bubble when closed */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={() => {
              setIsOpen(true);
              setHasUnread(false);
            }}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-background-midnight/90 border border-accent-cyan/40 backdrop-blur-md shadow-holo-card cursor-pointer hover:border-accent-cyan hover:shadow-holo-cyan transition-all group"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan" />
            </span>
            <span className="font-mono text-[11px] text-white font-medium group-hover:text-accent-cyan transition-colors">
              Chat with AKSHATH.OS
            </span>
            <span className="font-mono text-[10px] text-accent-cyan px-1.5 py-0.2 rounded bg-accent-cyan/15 border border-accent-cyan/30">
              AI
            </span>
          </motion.div>
        )}

        {/* Floating Holographic Button */}
        <motion.button
          onClick={() => {
            setIsOpen((prev) => !prev);
            setIsMinimized(false);
            setHasUnread(false);
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
          className={`relative group w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 ${
            isOpen
              ? "bg-accent-red/20 border-2 border-accent-red shadow-[0_0_25px_rgba(255,48,59,0.5)] text-accent-red"
              : "bg-background-midnight/90 border-2 border-accent-cyan/60 text-accent-cyan shadow-[0_0_20px_rgba(0,255,136,0.35)] hover:border-accent-cyan hover:shadow-[0_0_30px_rgba(0,255,136,0.6)]"
          } backdrop-blur-xl`}
        >
          {/* Cyber Ambient Halo */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-accent-cyan/20 via-transparent to-accent-red/20 opacity-0 group-hover:opacity-100 transition-opacity" />

          {/* Icon state */}
          {isOpen ? (
            <X className="w-6 h-6 transition-transform group-hover:rotate-90 duration-300" />
          ) : (
            <div className="relative flex items-center justify-center">
              <Bot className="w-7 h-7 text-accent-cyan transition-transform group-hover:scale-110" />
              <Sparkles className="w-3.5 h-3.5 text-accent-red absolute -top-1 -right-1 animate-pulse" />
            </div>
          )}

          {/* Status Badge Pin */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-accent-cyan border-2 border-background-midnight" />
            </span>
          )}
        </motion.button>
      </div>

      {/* ========================================================
          GLASSMORPHISM CHAT WINDOW (Floating Panel)
         ======================================================== */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              height: isMinimized ? "auto" : undefined,
            }}
            exit={{ opacity: 0, y: 25, scale: 0.92 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[440px] md:w-[460px] ${
              isMinimized ? "h-auto" : "h-[600px] max-h-[82vh]"
            } flex flex-col rounded-2xl bg-[#030708]/95 border border-accent-cyan/40 backdrop-blur-2xl shadow-[0_10px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(0,255,136,0.2)] overflow-hidden`}
          >
            {/* Corner Holographic Accent Lines */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-accent-cyan pointer-events-none z-20" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-accent-cyan pointer-events-none z-20" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-accent-cyan pointer-events-none z-20" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-accent-cyan pointer-events-none z-20" />

            {/* Top Glass Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-background-midnight/90 border-b border-accent-cyan/20 font-mono select-none">
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8 rounded-lg bg-accent-cyan/10 border border-accent-cyan/50 flex items-center justify-center shadow-[0_0_12px_rgba(0,255,136,0.3)]">
                  <Bot className="w-4 h-4 text-accent-cyan" />
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan absolute -bottom-0.5 -right-0.5 shadow-[0_0_4px_#00FF88]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-white text-sm tracking-wider">
                      AKSHATH<span className="text-accent-cyan">.OS</span>
                    </span>
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/30">
                      AI CORE
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-typography-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
                    <span>ONLINE // GROUNDED KNOWLEDGE</span>
                  </div>
                </div>
              </div>

              {/* Header Action Controls */}
              <div className="flex items-center gap-1.5">
                {/* Clear Chat Button */}
                <button
                  onClick={handleClearHistory}
                  title="Clear conversation history"
                  className="p-1.5 rounded-lg text-typography-muted hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                {/* Minimize Toggle */}
                <button
                  onClick={() => setIsMinimized((prev) => !prev)}
                  title={isMinimized ? "Expand window" : "Minimize window"}
                  className="p-1.5 rounded-lg text-typography-muted hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>

                {/* Close Button */}
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close assistant"
                  className="p-1.5 rounded-lg text-typography-muted hover:text-accent-red hover:bg-accent-red/10 border border-transparent hover:border-accent-red/30 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body (Hidden when minimized) */}
            {!isMinimized && (
              <>
                {/* Messages Stream */}
                <div
                  ref={chatContainerRef}
                  className="flex-1 p-4 overflow-y-auto space-y-4 font-sans text-xs scrollbar-thin scrollbar-thumb-accent-cyan/20 scrollbar-track-transparent"
                >
                  {/* Subtle System Security Eyebrow */}
                  <div className="flex items-center justify-center my-1">
                    <span className="text-[10px] font-mono text-typography-muted px-2.5 py-0.5 rounded-full bg-background-navy/60 border border-white/5">
                      🔒 SECURE PORTFOLIO TELEMETRY // VERIFIED GROUND TRUTH
                    </span>
                  </div>

                  {messages.map((message) => {
                    const isUser = message.role === "user";
                    return (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`flex flex-col ${
                          isUser ? "items-end" : "items-start"
                        }`}
                      >
                        {/* Sender Label & Timestamp */}
                        <div className="flex items-center gap-2 mb-1 px-1 font-mono text-[10px] text-typography-muted">
                          {isUser ? (
                            <>
                              <span>{message.timestamp}</span>
                              <span className="text-white font-semibold">YOU</span>
                            </>
                          ) : (
                            <>
                              <span className="text-accent-cyan font-bold flex items-center gap-1">
                                <Sparkles className="w-2.5 h-2.5 text-accent-cyan" />
                                AKSHATH.OS
                              </span>
                              <span>•</span>
                              <span>{message.timestamp}</span>
                              {message.source === "ai" && (
                                <span className="text-[9px] px-1 rounded bg-accent-red/15 text-accent-red border border-accent-red/30">
                                  AI GEN
                                </span>
                              )}
                            </>
                          )}
                        </div>

                        {/* Bubble */}
                        <div
                          className={`max-w-[88%] rounded-2xl p-3.5 font-sans leading-relaxed transition-all ${
                            isUser
                              ? "bg-accent-cyan/15 text-white border border-accent-cyan/40 shadow-[0_0_15px_rgba(0,255,136,0.15)] rounded-tr-none"
                              : "bg-background-midnight/90 text-typography-secondary border border-accent-cyan/25 shadow-holo-card rounded-tl-none"
                          }`}
                        >
                          {renderMessageContent(message.content)}

                          {/* Action Links / Buttons if provided */}
                          {message.links && message.links.length > 0 && (
                            <div className="mt-3 pt-2.5 border-t border-accent-cyan/15 flex flex-wrap gap-2">
                              {message.links.map((link, lIdx) => (
                                <a
                                  key={lIdx}
                                  href={link.url}
                                  target={link.url.startsWith("http") ? "_blank" : undefined}
                                  rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-accent-cyan/10 hover:bg-accent-cyan/20 border border-accent-cyan/40 text-accent-cyan font-mono text-[11px] font-medium transition-all hover:shadow-[0_0_10px_rgba(0,255,136,0.3)]"
                                >
                                  <span>{link.label}</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Inline Follow-up Suggestions for latest assistant message */}
                        {message.suggestedFollowUps &&
                          message.id === messages[messages.length - 1].id &&
                          !isLoading && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5 max-w-[92%]">
                              {message.suggestedFollowUps.map((prompt, pIdx) => (
                                <button
                                  key={pIdx}
                                  onClick={() => handleQuestionChipClick(prompt)}
                                  className="text-left font-mono text-[10px] text-typography-secondary hover:text-white px-2 py-1 rounded-md bg-white/5 hover:bg-accent-cyan/15 border border-white/10 hover:border-accent-cyan/40 transition-all flex items-center gap-1"
                                >
                                  <span className="text-accent-cyan">›</span>
                                  <span>{prompt}</span>
                                </button>
                              ))}
                            </div>
                          )}
                      </motion.div>
                    );
                  })}

                  {/* Animated Typing Indicator */}
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-start"
                    >
                      <div className="flex items-center gap-2 mb-1 px-1 font-mono text-[10px] text-accent-cyan">
                        <Sparkles className="w-2.5 h-2.5 animate-spin" />
                        <span>PROCESSING TELEMETRY...</span>
                      </div>
                      <div className="rounded-2xl rounded-tl-none bg-background-midnight/90 border border-accent-cyan/30 p-3.5 flex items-center gap-2 shadow-holo-card">
                        <span className="w-2 h-2 rounded-full bg-accent-cyan animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-2 h-2 rounded-full bg-accent-cyan animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-2 h-2 rounded-full bg-accent-cyan animate-bounce" />
                        <span className="ml-1 text-[11px] font-mono text-typography-muted">
                          Querying knowledge core...
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* Error Notification Banner */}
                  {errorState && (
                    <div className="p-2.5 rounded-lg bg-accent-red/15 border border-accent-red/40 flex items-center gap-2 text-accent-red font-mono text-[11px]">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorState}</span>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>

                {/* Suggested Questions Horizon (Always accessible scrollable chips) */}
                <div className="px-4 py-2 border-t border-accent-cyan/15 bg-background-midnight/70 overflow-x-auto whitespace-nowrap scrollbar-none flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-accent-cyan uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-accent-cyan" />
                    FAQ:
                  </span>
                  {SUGGESTED_QUESTIONS.map((question, qIdx) => (
                    <button
                      key={qIdx}
                      onClick={() => handleQuestionChipClick(question)}
                      disabled={isLoading}
                      className="inline-flex shrink-0 items-center gap-1 px-2.5 py-1 rounded-full bg-white/5 hover:bg-accent-cyan/15 border border-white/10 hover:border-accent-cyan/40 text-[11px] font-mono text-typography-secondary hover:text-white transition-all disabled:opacity-40"
                    >
                      <span>{question}</span>
                    </button>
                  ))}
                </div>

                {/* Cyber Input Bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="p-3 bg-background-midnight/95 border-t border-accent-cyan/20 flex items-center gap-2"
                >
                  <div className="relative flex-1">
                    <input
                      ref={inputRef}
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask AKSHATH.OS anything..."
                      disabled={isLoading}
                      className="w-full bg-[#030708] border border-accent-cyan/35 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-typography-muted font-sans focus:outline-none focus:border-accent-cyan focus:shadow-[0_0_15px_rgba(0,255,136,0.3)] transition-all disabled:opacity-50"
                    />
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 pointer-events-none text-[10px] font-mono text-typography-muted">
                      <span>↵</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading || !inputValue.trim()}
                    aria-label="Send message"
                    className="p-2.5 rounded-xl bg-accent-cyan/20 hover:bg-accent-cyan/30 border border-accent-cyan/50 text-accent-cyan disabled:opacity-40 disabled:hover:bg-accent-cyan/20 hover:shadow-[0_0_15px_rgba(0,255,136,0.4)] transition-all cursor-pointer disabled:cursor-not-allowed shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
