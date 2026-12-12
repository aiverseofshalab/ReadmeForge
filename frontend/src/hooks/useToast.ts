"use client";

import { useCallback, useRef, useState } from "react";

export type ToastVariant = "default" | "success" | "error";

export interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
  actionLabel?: string;
  onAction?: () => void;
}

export function useToast() {
  const [toast, setToast] = useState<ToastItem | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismissToast = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(null);
  }, []);

  const showToast = useCallback(
    (
      message: string,
      variant: ToastVariant = "default",
      options?: { durationMs?: number; actionLabel?: string; onAction?: () => void }
    ) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      const id = Date.now();
      setToast({
        id,
        message,
        variant,
        actionLabel: options?.actionLabel,
        onAction: options?.onAction,
      });
      timerRef.current = setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, options?.durationMs ?? 3600);
    },
    []
  );

  return { toast, showToast, dismissToast };
}
