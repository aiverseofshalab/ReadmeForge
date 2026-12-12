import React from "react";

interface InsetCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
}

const PADDING_CLASSES = {
  none: "",
  sm: "p-3.5 sm:p-4",
  md: "p-4 sm:p-5",
  lg: "p-5 sm:p-6",
};

export function InsetCard({
  children,
  className = "",
  padding = "md",
}: InsetCardProps) {
  return (
    <div
      className={`rounded-card border border-hairline bg-surface shadow-card ${PADDING_CLASSES[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
