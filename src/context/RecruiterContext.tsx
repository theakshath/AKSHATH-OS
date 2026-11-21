"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type RecruiterTab =
  | "quick"
  | "resume"
  | "skills"
  | "projects"
  | "achievements"
  | "contact";

interface RecruiterContextType {
  isOpen: boolean;
  activeTab: RecruiterTab;
  openRecruiter: (tab?: RecruiterTab) => void;
  closeRecruiter: () => void;
  setActiveTab: (tab: RecruiterTab) => void;
}

const RecruiterContext = createContext<RecruiterContextType | undefined>(undefined);

export function RecruiterProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<RecruiterTab>("quick");

  // Support deep linking via hash
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === "#recruiter") {
        setActiveTab("quick");
        setIsOpen(true);
      } else if (hash === "#resume" || hash === "#resumecenter") {
        setActiveTab("resume");
        setIsOpen(true);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const openRecruiter = (tab?: RecruiterTab) => {
    if (tab) setActiveTab(tab);
    setIsOpen(true);
  };

  const closeRecruiter = () => {
    setIsOpen(false);
    // If the hash was #recruiter, clear it without jump
    if (
      window.location.hash === "#recruiter" ||
      window.location.hash === "#resume"
    ) {
      window.history.pushState(
        "",
        document.title,
        window.location.pathname + window.location.search
      );
    }
  };

  return (
    <RecruiterContext.Provider
      value={{
        isOpen,
        activeTab,
        openRecruiter,
        closeRecruiter,
        setActiveTab,
      }}
    >
      {children}
    </RecruiterContext.Provider>
  );
}

export function useRecruiter() {
  const context = useContext(RecruiterContext);
  if (!context) {
    throw new Error("useRecruiter must be used within a RecruiterProvider");
  }
  return context;
}
