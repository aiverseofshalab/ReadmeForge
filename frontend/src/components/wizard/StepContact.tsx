"use client";

import React from "react";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import type { ContactInfo, OtherLinkItem } from "@/types/readme";

interface StepContactProps {
  value: ContactInfo;
  onChange: (next: ContactInfo) => void;
  errors: Partial<Record<string, string>>;
}

export function StepContact({ value, onChange, errors }: StepContactProps) {
  const addLink = () => {
    if (value.otherLinks.length >= 5) return;
    const nextItem: OtherLinkItem = {
      id: `link-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label: "",
      url: "",
    };
    onChange({ ...value, otherLinks: [...value.otherLinks, nextItem] });
  };

  const updateLink = (id: string, patch: Partial<OtherLinkItem>) => {
    onChange({
      ...value,
      otherLinks: value.otherLinks.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    });
  };

  const removeLink = (id: string) => {
    onChange({
      ...value,
      otherLinks: value.otherLinks.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="divide-y divide-hairline">
      <div className="space-y-4 pb-6">
        <div>
          <h2 className="text-[14px] font-semibold text-ink">Primary channels</h2>
          <p className="mt-0.5 text-[12px] text-muted">
            Rendered as social buttons and your contact footer.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="LinkedIn URL"
            type="url"
            placeholder="https://linkedin.com/in/aaravmehta"
            value={value.linkedin}
            onChange={(e) => onChange({ ...value, linkedin: e.target.value })}
            error={errors["contact.linkedin"]}
            optional
          />
          <Input
            label="X / Twitter"
            placeholder="https://x.com/aaravmehta or @aaravmehta"
            value={value.twitter}
            onChange={(e) => onChange({ ...value, twitter: e.target.value })}
            optional
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Email"
            type="email"
            placeholder="aarav@example.com"
            value={value.email}
            onChange={(e) => onChange({ ...value, email: e.target.value })}
            error={errors["contact.email"]}
            optional
          />
          <Input
            label="Portfolio website"
            type="url"
            placeholder="https://aaravmehta.dev"
            value={value.portfolio}
            onChange={(e) => onChange({ ...value, portfolio: e.target.value })}
            error={errors["contact.portfolio"]}
            optional
          />
        </div>
      </div>

      <div className="space-y-4 pt-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-[14px] font-semibold text-ink">Other links</h2>
            <p className="mt-0.5 text-[12px] text-muted">
              Technical blog, Kaggle, or newsletter.
            </p>
          </div>
          {value.otherLinks.length < 5 && (
            <Button variant="secondary" size="sm" onClick={addLink}>
              <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              Add link
            </Button>
          )}
        </div>

        {value.otherLinks.length > 0 && (
          <div className="space-y-2.5">
            {value.otherLinks.map((link, index) => (
              <div
                key={link.id}
                className="grid grid-cols-1 gap-3 rounded-card border border-hairline bg-surface p-3 sm:grid-cols-[1fr_1.4fr_auto] sm:items-end"
              >
                <Input
                  label="Label"
                  placeholder="Technical Blog"
                  value={link.label}
                  onChange={(e) =>
                    updateLink(link.id, { label: e.target.value })
                  }
                />
                <Input
                  label="URL"
                  type="url"
                  placeholder="https://notes.aaravmehta.dev"
                  value={link.url}
                  onChange={(e) => updateLink(link.id, { url: e.target.value })}
                  error={errors[`contact.otherLinks.${index}.url`]}
                />
                <button
                  type="button"
                  onClick={() => removeLink(link.id)}
                  aria-label={`Remove link ${index + 1}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-control text-muted hover:bg-danger/10 hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
