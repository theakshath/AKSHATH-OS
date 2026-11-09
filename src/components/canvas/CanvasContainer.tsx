"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { HoloCoreFallback } from "./HoloCoreFallback";

// Dynamically load the R3F Canvas without SSR
const DynamicHoloEnergyCore = dynamic(
  () => import("./HoloEnergyCore").then((mod) => mod.HoloEnergyCore),
  {
    ssr: false,
    loading: () => <HoloCoreFallback />,
  }
);

export function CanvasContainer() {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    // Check WebGL availability
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      setHasWebGL(Boolean(gl));
    } catch {
      setHasWebGL(false);
    }
  }, []);

  if (hasWebGL === false) {
    return <HoloCoreFallback />;
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <DynamicHoloEnergyCore />
    </div>
  );
}

