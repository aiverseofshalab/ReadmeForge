"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { motionConfig } from "@/lib/design-tokens";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: ButtonVariant;
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-white hover:opacity-95 border border-transparent disabled:opacity-45",
  secondary:
    "bg-surface text-ink border border-hairline hover:bg-subtleBg disabled:opacity-45",
  ghost:
    "bg-transparent text-muted hover:text-ink hover:bg-subtleBg border border-transparent disabled:opacity-45",
  danger:
    "bg-danger/10 text-danger border border-danger/20 hover:bg-danger/15 disabled:opacity-45",
};

const SIZE_CLASSES = {
  sm: "h-8 px-2.5 text-[13px]",
  md: "h-10 px-3.5 text-[14px]",
  lg: "h-11 px-5 text-[14px]",
};

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled,
  children,
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={{ duration: motionConfig.durationFast, ease: motionConfig.easeOut }}
      className={`inline-flex items-center justify-center gap-2 rounded-control font-medium tracking-[-0.01em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
