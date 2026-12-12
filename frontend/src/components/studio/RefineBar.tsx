"use client";

import React, { useState } from "react";
import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface RefineBarProps {
  onRefine: (instruction: string) => void;
  disabled?: boolean;
}

const QUICK_PROMPTS = [
  "Make it more minimal",
  "Shorten project descriptions",
  "Move skills above projects",
];

export function RefineBar({ onRefine, disabled = false }: RefineBarProps) {
  const [instruction, setInstruction] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = instruction.trim();
    if (!trimmed || disabled) return;
    onRefine(trimmed);
    setInstruction("");
  };

  return (
    <div className="space-y-2.5">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-2 sm:flex-row sm:items-center"
      >
        <label htmlFor="refine-instruction" className="sr-only">
          Refine README instruction
        </label>
        <input
          id="refine-instruction"
          type="text"
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          disabled={disabled}
          placeholder="Refine this README (for example: make it more minimal)"
          className="min-h-[44px] flex-1 rounded-input border border-transparent bg-field px-3.5 py-2 text-[15px] text-ink placeholder:text-subtle transition-shadow focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/30 disabled:opacity-50"
        />
        <Button
          type="submit"
          variant="primary"
          disabled={disabled || !instruction.trim()}
          className="shrink-0"
        >
          <span>Refine</span>
          <ArrowUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </Button>
      </form>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-[12px] text-subtle">Try:</span>
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={disabled}
            onClick={() => onRefine(prompt)}
            className="inline-flex min-h-[30px] items-center rounded-full border border-hairline bg-elevated px-3 py-1 text-[12px] text-muted transition-colors hover:border-accent/40 hover:text-ink disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {prompt}
          </button>
        ))}
      </div>
    </div>
  );
}
