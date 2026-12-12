"use client";

import React, { useId, useState } from "react";
import { Plus, X } from "lucide-react";

interface TagInputProps {
  label: string;
  tags: string[];
  onChange: (nextTags: string[]) => void;
  suggestions?: string[];
  placeholder?: string;
  maxTags?: number;
}

export function TagInput({
  label,
  tags,
  onChange,
  suggestions = [],
  placeholder = "Type and press Enter",
  maxTags = 25,
}: TagInputProps) {
  const [draft, setDraft] = useState("");
  const inputId = useId();

  const addTag = (raw: string) => {
    const cleaned = raw.trim();
    if (!cleaned || tags.length >= maxTags) return;
    const exists = tags.some((t) => t.toLowerCase() === cleaned.toLowerCase());
    if (exists) {
      setDraft("");
      return;
    }
    onChange([...tags, cleaned]);
    setDraft("");
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      if (draft.trim()) {
        e.preventDefault();
        e.stopPropagation();
        addTag(draft);
      }
    } else if (e.key === "Backspace" && !draft && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  const remainingSuggestions = suggestions.filter(
    (s) => !tags.some((t) => t.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={inputId} className="text-[13px] font-medium text-ink">
          {label}
        </label>
        <span className="text-[12px] text-subtle">{tags.length} added</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 rounded-input border border-hairline bg-surface p-2 transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/20">
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => removeTag(tag)}
            aria-label={`Remove ${tag}`}
            className="inline-flex h-7 items-center gap-1 rounded-[6px] border border-hairline bg-subtleBg px-2 text-[12.5px] font-medium text-ink transition-colors hover:border-danger/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span>{tag}</span>
            <X className="h-3 w-3 text-muted" strokeWidth={1.5} aria-hidden="true" />
          </button>
        ))}

        <input
          id={inputId}
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? placeholder : "Add another"}
          className="h-7 min-w-[140px] flex-1 bg-transparent px-1 text-[14px] text-ink placeholder:text-subtle focus:outline-none"
        />

        {draft.trim() && (
          <button
            type="button"
            onClick={() => addTag(draft)}
            className="inline-flex h-7 items-center gap-1 rounded-[6px] bg-accent px-2.5 text-[12px] font-medium text-white"
          >
            <Plus className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
            Add
          </button>
        )}
      </div>

      {remainingSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-0.5 text-[12px] text-subtle">Quick add:</span>
          {remainingSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => addTag(suggestion)}
              className="inline-flex h-6 items-center gap-1 rounded-[6px] border border-hairline bg-surface px-2 text-[12px] text-muted transition-colors hover:border-accent/50 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Plus className="h-3 w-3" strokeWidth={1.5} aria-hidden="true" />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
