"use client";

import React from "react";
import { RecruiterProvider } from "@/context/RecruiterContext";
import { RecruiterModal } from "@/components/recruiter/RecruiterModal";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <RecruiterProvider>
      {children}
      <RecruiterModal />
    </RecruiterProvider>
  );
}
