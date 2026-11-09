"use client";

import React from "react";

export function HoloCoreFallback() {
  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none select-none">
      {/* Outer ambient glow */}
      <div className="absolute w-72 h-72 rounded-full bg-accent-cyan/15 blur-[60px] animate-pulse" />
      <div className="absolute w-40 h-40 rounded-full bg-accent-red/10 blur-[40px]" />

      {/* Outer rotating cyan ring */}
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-accent-cyan/30 flex items-center justify-center animate-[spin_20s_linear_infinite]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_10px_#42D9F5]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-accent-red shadow-[0_0_8px_#FF303B]" />

        {/* Middle reverse rotating ring */}
        <div className="w-48 h-48 sm:w-60 sm:h-60 rounded-full border border-dashed border-accent-cyan/40 flex items-center justify-center animate-[spin_12s_linear_infinite_reverse]">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border border-white/10 flex items-center justify-center">
            {/* Core pulsating sphere */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-background-navy via-accent-cyan/40 to-white/60 shadow-holo-cyan animate-pulse border border-accent-cyan/50 flex items-center justify-center">
              <span className="font-mono text-[9px] text-accent-cyan font-bold tracking-widest">
                CORE
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

