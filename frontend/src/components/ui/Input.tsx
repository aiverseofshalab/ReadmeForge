"use client";

import React, { useId } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
  optional?: boolean;
}

export function Input({
  label,
  hint,
  error,
  optional = false,
  id,
  className = "",
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const describedBy = [error ? errorId : null, hint ? hintId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={inputId}
          className="block text-[13px] font-medium text-ink"
        >
          {label}
        </label>
        {optional && (
          <span className="text-[12px] text-subtle">Optional</span>
        )}
      </div>

      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        className={`h-10 w-full rounded-input border bg-surface px-3 text-[14px] text-ink placeholder:text-subtle transition-colors ${
          error
            ? "border-danger focus:border-danger focus:ring-2 focus:ring-danger/20"
            : "border-hairline focus:border-accent focus:ring-2 focus:ring-accent/20"
        } focus:outline-none ${className}`}
        {...rest}
      />

      {error ? (
        <p id={errorId} role="alert" className="text-[12px] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[12px] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
