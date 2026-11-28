"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  GraduationCap,
  School,
  BookOpen,
  MapPin,
  ExternalLink,
  Calendar,
} from "lucide-react";
import { EDUCATION_TIMELINE, EducationTimelineItem } from "@/data/academic";

function getEducationIcon(type: EducationTimelineItem["iconType"]) {
  if (type === "school") return <School className="w-5 h-5" />;
  if (type === "college") return <BookOpen className="w-5 h-5" />;
  return <GraduationCap className="w-5 h-5" />;
}

export function AcademicProfileSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="academic"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-14 scroll-mt-20 overflow-hidden"
    >
      {/* Subtle Holographic Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[560px] h-[280px] bg-accent-cyan/5 rounded-full blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 right-8 w-56 h-56 bg-[#FF303B]/5 rounded-full blur-[110px]"
      />

      {/* 1. Scroll-Triggered Section Heading */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="text-center space-y-3 relative z-10"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-cyan/15 border border-accent-cyan/35 text-accent-cyan font-mono text-xs">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>ACADEMIC JOURNEY {"//"} 03</span>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          EDUCATION <span className="text-accent-cyan">TIMELINE</span>
        </h2>

        <p className="font-mono text-xs sm:text-sm text-[#C5D0DA] max-w-xl mx-auto leading-relaxed">
          A progressive academic chapter from foundational schooling in Davangere to Computer Science &amp; Engineering.
        </p>
      </motion.div>

      {/* 2. Interactive Vertical Education Timeline */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="relative pl-8 sm:pl-12 space-y-8">
          {/* Glowing Cyan Connecting Line (Animated reveal) */}
          <motion.div
            aria-hidden="true"
            initial={prefersReducedMotion ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute left-3 sm:left-4 top-3 bottom-3 w-[2px] bg-gradient-to-b from-accent-cyan via-accent-cyan/70 to-[#FF303B]/50 shadow-[0_0_12px_rgba(66,217,245,0.5)]"
          />

          {EDUCATION_TIMELINE.map((edu, idx) => {
            const isRed = edu.accent === "red";
            return (
              <motion.article
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: 0.2 + idx * 0.16,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative group"
              >
                {/* Glowing Timeline Node */}
                <motion.div
                  aria-hidden="true"
                  initial={prefersReducedMotion ? false : { scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.25 + idx * 0.16,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`absolute -left-[27px] sm:-left-[39px] top-7 w-4 h-4 rounded-full bg-[#05080D] border-2 ${
                    isRed
                      ? "border-[#FF303B] shadow-[0_0_14px_rgba(255,48,59,0.65)]"
                      : "border-accent-cyan shadow-[0_0_14px_rgba(66,217,245,0.7)]"
                  } transition-transform duration-300 group-hover:scale-125 motion-reduce:transition-none`}
                />

                {/* Glassmorphism Education Card */}
                <div
                  className={`p-5 sm:p-7 rounded-2xl bg-[#102338]/45 backdrop-blur-xl border transition-all duration-300 motion-reduce:transition-none group-hover:-translate-y-1 motion-reduce:group-hover:translate-y-0 ${
                    isRed
                      ? "border-[#FF303B]/30 hover:border-[#FF303B]/70 shadow-[0_8px_32px_rgba(5,8,13,0.6),0_0_25px_rgba(255,48,59,0.08)] hover:shadow-[0_12px_36px_rgba(5,8,13,0.75),0_0_32px_rgba(255,48,59,0.18)]"
                      : "border-accent-cyan/30 hover:border-accent-cyan/75 shadow-[0_8px_32px_rgba(5,8,13,0.6),0_0_25px_rgba(66,217,245,0.08)] hover:shadow-[0_12px_36px_rgba(5,8,13,0.75),0_0_32px_rgba(66,217,245,0.2)]"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {/* School / Graduation Icon */}
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                          isRed
                            ? "bg-[#FF303B]/15 border-[#FF303B]/40 text-[#FF303B]"
                            : "bg-accent-cyan/15 border-accent-cyan/40 text-accent-cyan"
                        }`}
                      >
                        {getEducationIcon(edu.iconType)}
                      </div>

                      <div className="space-y-1.5">
                        {/* Step & Stage Label */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-mono text-[11px] font-bold uppercase tracking-wider ${
                              isRed ? "text-[#FF303B]" : "text-accent-cyan"
                            }`}
                          >
                            {edu.label}
                          </span>
                          {edu.isCurrent && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-accent-cyan/15 text-accent-cyan border border-accent-cyan/40">
                              CURRENT
                            </span>
                          )}
                        </div>

                        {/* Prominent Institution Name */}
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                          {edu.institution}
                        </h3>

                        {/* Degree & Field */}
                        <p className="font-mono text-xs sm:text-sm text-[#C5D0DA]">
                          <strong className="text-white">{edu.degree}</strong> — {edu.field}
                        </p>

                        {edu.affiliation && (
                          <p className="font-mono text-[11px] text-[#C5D0DA]/90">
                            {edu.affiliation}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Location, Period & Optional School Website */}
                    <div className="flex sm:flex-col items-start sm:items-end justify-between gap-2.5 shrink-0 pl-15 sm:pl-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#05080D]/80 border border-white/15 font-mono text-xs text-[#C5D0DA]">
                        <MapPin
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isRed ? "text-[#FF303B]" : "text-accent-cyan"
                          }`}
                        />
                        <span>{edu.location}</span>
                      </span>

                      {edu.period && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/35 font-mono text-xs font-semibold text-accent-cyan">
                          <Calendar className="w-3 h-3 shrink-0" />
                          <span>{edu.period}</span>
                        </span>
                      )}

                      {edu.website && (
                        <a
                          href={edu.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#05080D] hover:bg-accent-cyan/15 border border-accent-cyan/40 text-accent-cyan font-mono text-xs font-semibold transition-colors"
                        >
                          <span>Institution Website</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
