"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

type ApplicationModalContextValue = {
  open: boolean;
  openModal: () => void;
  closeModal: () => void;
  phase: "idle" | "entering" | "open" | "leaving";
};

const ApplicationModalContext = createContext<ApplicationModalContextValue | null>(
  null
);

export function ApplicationModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [phase, setPhase] = useState<
    "idle" | "entering" | "open" | "leaving"
  >("idle");

  const openModal = useCallback(() => {
    setOpen(true);
    setPhase("entering");
    window.setTimeout(() => setPhase("open"), 40);
  }, []);

  const closeModal = useCallback(() => {
    setPhase("leaving");
    window.setTimeout(() => {
      setOpen(false);
      setPhase("idle");
    }, 320);
  }, []);

  const value = useMemo(
    () => ({
      open,
      openModal,
      closeModal,
      phase,
    }),
    [closeModal, open, openModal, phase]
  );

  return (
    <ApplicationModalContext.Provider value={value}>
      {children}
    </ApplicationModalContext.Provider>
  );
}

export function useApplicationModal(): ApplicationModalContextValue {
  const ctx = useContext(ApplicationModalContext);
  if (!ctx) {
    throw new Error(
      "useApplicationModal must be used within ApplicationModalProvider"
    );
  }
  return ctx;
}
