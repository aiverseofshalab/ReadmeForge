"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Check, Info, X } from "lucide-react";
import type { ToastItem } from "@/hooks/useToast";
import { motionConfig } from "@/lib/design-tokens";

interface ToastPillProps {
  toast: ToastItem | null;
  onDismiss: () => void;
}

export function ToastPill({ toast, onDismiss }: ToastPillProps) {
  return (
    <div
      className="pointer-events-none fixed bottom-5 right-5 z-50 flex justify-end pl-4"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: motionConfig.durationFast, ease: motionConfig.easeOut }}
            className="pointer-events-auto flex items-center gap-2.5 rounded-control border border-hairline bg-surface px-3.5 py-2.5 text-[13px] font-medium text-ink shadow-window"
          >
            {toast.variant === "success" && (
              <Check className="h-4 w-4 shrink-0 text-success" strokeWidth={1.75} aria-hidden="true" />
            )}
            {toast.variant === "error" && (
              <AlertCircle className="h-4 w-4 shrink-0 text-danger" strokeWidth={1.75} aria-hidden="true" />
            )}
            {toast.variant === "default" && (
              <Info className="h-4 w-4 shrink-0 text-accentInk" strokeWidth={1.75} aria-hidden="true" />
            )}

            <span>{toast.message}</span>

            {toast.actionLabel && toast.onAction && (
              <button
                type="button"
                onClick={() => {
                  toast.onAction?.();
                  onDismiss();
                }}
                className="ml-1 rounded px-1.5 py-0.5 text-[12px] font-semibold text-accentInk hover:bg-subtleBg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {toast.actionLabel}
              </button>
            )}

            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss notification"
              className="ml-0.5 rounded p-0.5 text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
