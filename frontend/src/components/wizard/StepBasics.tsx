"use client";

import React from "react";
import { Input } from "@/components/ui/Input";
import type { BasicsInfo } from "@/types/readme";

interface StepBasicsProps {
  value: BasicsInfo;
  onChange: (next: BasicsInfo) => void;
  errors: Partial<Record<string, string>>;
}

export function StepBasics({ value, onChange, errors }: StepBasicsProps) {
  const updateField = <K extends keyof BasicsInfo>(
    key: K,
    fieldVal: BasicsInfo[K]
  ) => {
    onChange({ ...value, [key]: fieldVal });
  };

  return (
    <div className="divide-y divide-hairline">
      <div className="space-y-4 pb-6">
        <div>
          <h2 className="text-[14px] font-semibold text-ink">Identity</h2>
          <p className="mt-0.5 text-[12px] text-muted">
            Core details shown in your profile header and links.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Full name"
            placeholder="Aarav Mehta"
            value={value.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            error={errors.fullName}
            autoComplete="name"
            required
          />
          <Input
            label="GitHub username"
            placeholder="aaravmehta"
            value={value.githubUsername}
            onChange={(e) => updateField("githubUsername", e.target.value)}
            error={errors.githubUsername}
            hint="Used for profile links and GitHub stat widgets."
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Desired job title"
            placeholder="Software Engineer"
            value={value.jobTitle}
            onChange={(e) => updateField("jobTitle", e.target.value)}
            error={errors.jobTitle}
            hint="Used verbatim without substitution."
            required
          />
          <Input
            label="Location"
            placeholder="Bengaluru, India"
            value={value.location}
            onChange={(e) => updateField("location", e.target.value)}
            optional
          />
        </div>

        <Input
          label="Short tagline"
          placeholder="Building low-latency backend services and reliable web interfaces."
          value={value.tagline}
          onChange={(e) => updateField("tagline", e.target.value)}
          error={errors.tagline}
          optional
        />
      </div>

      <div className="space-y-4 pt-6">
        <div>
          <h2 className="text-[14px] font-semibold text-ink">Education</h2>
          <p className="mt-0.5 text-[12px] text-muted">
            Leave empty to omit education from your profile bio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            label="Degree"
            placeholder="B.Tech in Computer Science"
            value={value.education.degree}
            onChange={(e) =>
              updateField("education", {
                ...value.education,
                degree: e.target.value,
              })
            }
            optional
          />
          <Input
            label="College or university"
            placeholder="NIT Surathkal"
            value={value.education.college}
            onChange={(e) =>
              updateField("education", {
                ...value.education,
                college: e.target.value,
              })
            }
            optional
          />
        </div>
      </div>
    </div>
  );
}
