"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";

export interface CommandItem {
  id: string;
  label: string;
  group: string;
  shortcut?: string;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  commands: CommandItem[];
}

export function CommandPalette({
  open,
  onClose,
  commands,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    setTimeout(() => inputRef.current?.focus(), 10);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].onSelect();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, filtered, onClose, open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-card border border-hairline bg-surface shadow-window">
        <div className="flex items-center gap-2.5 border-b border-hairline px-3.5">
          <Search className="h-4 w-4 text-muted" strokeWidth={1.5} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Type a command or jump to a step..."
            className="h-11 flex-1 bg-transparent text-[14px] text-ink placeholder:text-subtle focus:outline-none"
          />
          <kbd className="rounded border border-hairline bg-subtleBg px-1.5 py-0.5 font-mono text-[11px] text-muted">
            Esc
          </kbd>
        </div>

        <div className="max-h-[320px] overflow-y-auto p-1.5">
          {filtered.length === 0 ? (
            <div className="px-3 py-6 text-center text-[13px] text-muted">
              No matching commands.
            </div>
          ) : (
            filtered.map((cmd, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => {
                    cmd.onSelect();
                    onClose();
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-control px-3 py-2 text-left text-[13px] transition-colors ${
                    active
                      ? "bg-accent text-white"
                      : "text-ink hover:bg-subtleBg"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] ${
                        active ? "text-white/80" : "text-subtle"
                      }`}
                    >
                      {cmd.group}
                    </span>
                    <span className="font-medium">{cmd.label}</span>
                  </div>
                  {cmd.shortcut && (
                    <kbd
                      className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                        active
                          ? "bg-white/20 text-white"
                          : "border border-hairline bg-subtleBg text-muted"
                      }`}
                    >
                      {cmd.shortcut}
                    </kbd>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
