"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Drives a native <dialog> (focus trap, Esc, inert page) with enter/exit
 * transitions. `open` is the desired state; data-state drives the CSS.
 */
export function useSheet(open: boolean, onClose: () => void, exitMs = 600) {
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<"open" | "closed">("closed");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open) {
      if (!dialog.open) dialog.showModal();
      const raf = requestAnimationFrame(() => setState("open"));
      return () => cancelAnimationFrame(raf);
    }
    setState("closed");
    if (!dialog.open) return;
    const t = setTimeout(() => dialog.close(), reduce ? 0 : exitMs);
    return () => clearTimeout(t);
  }, [open, exitMs]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    const onClick = (e: MouseEvent) => {
      if (e.target === dialog) onClose(); // backdrop click
    };
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("click", onClick);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("click", onClick);
    };
  }, [onClose]);

  return { ref, state };
}
