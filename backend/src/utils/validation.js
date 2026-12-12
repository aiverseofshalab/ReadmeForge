import { z } from "zod";

const optionalUrlSchema = z
  .string()
  .trim()
  .max(300, "URL must be 300 characters or fewer.")
  .refine(
    (val) => val === "" || /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(val),
    "Please enter a valid http:// or https:// URL."
  )
  .optional()
  .default("");

const skillListSchema = z
  .array(z.string().trim().min(1).max(40, "Each skill must be 40 characters or fewer."))
  .max(25, "Maximum 25 items allowed per skill category.")
  .default([]);

export const generateInputSchema = z.object({
  basics: z.object({
    fullName: z
      .string()
      .trim()
      .min(1, "Full name is required.")
      .max(100, "Full name must be 100 characters or fewer."),
    githubUsername: z
      .string()
      .trim()
      .min(1, "GitHub username is required.")
      .max(39, "GitHub username must be 39 characters or fewer.")
      .regex(
        /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,
        "Enter a valid GitHub username (letters, numbers, and single hyphens)."
      ),
    jobTitle: z
      .string()
      .trim()
      .min(1, "Desired job title is required.")
      .max(100, "Job title must be 100 characters or fewer."),
    tagline: z
      .string()
      .trim()
      .max(200, "Tagline must be 200 characters or fewer.")
      .optional()
      .default(""),
    location: z
      .string()
      .trim()
      .max(100, "Location must be 100 characters or fewer.")
      .optional()
      .default(""),
    education: z
      .object({
        degree: z.string().trim().max(120).optional().default(""),
        college: z.string().trim().max(140).optional().default(""),
      })
      .optional()
      .default({ degree: "", college: "" }),
  }),

  skills: z
    .object({
      languages: skillListSchema,
      frontend: skillListSchema,
      backend: skillListSchema,
      databases: skillListSchema,
      aiMl: skillListSchema,
      cloud: skillListSchema,
      devTools: skillListSchema,
    })
    .default({}),

  projects: z
    .array(
      z.object({
        id: z.string().max(64).optional(),
        name: z
          .string()
          .trim()
          .min(1, "Project name is required.")
          .max(100, "Project name must be 100 characters or fewer."),
        dates: z.string().trim().max(60).optional().default(""),
        description: z
          .string()
          .trim()
          .min(1, "Project description is required.")
          .max(600, "Project description must be 600 characters or fewer."),
        techStack: z
          .array(z.string().trim().min(1).max(40))
          .max(15, "Maximum 15 technologies per project.")
          .default([]),
        repoLink: optionalUrlSchema,
        status: z.enum(["live", "in progress", "private"]).default("live"),
      })
    )
    .max(10, "Maximum 10 projects allowed.")
    .default([]),

  achievements: z
    .array(
      z.object({
        id: z.string().max(64).optional(),
        category: z.enum(["hackathon", "certification", "award"]).default("certification"),
        title: z
          .string()
          .trim()
          .min(1, "Achievement title is required.")
          .max(140, "Achievement title must be 140 characters or fewer."),
        issuerOrEvent: z.string().trim().max(140).optional().default(""),
        date: z.string().trim().max(60).optional().default(""),
        detail: z.string().trim().max(300).optional().default(""),
      })
    )
    .max(15, "Maximum 15 achievements allowed.")
    .default([]),

  contact: z
    .object({
      linkedin: optionalUrlSchema,
      twitter: z.string().trim().max(200).optional().default(""),
      email: z
        .string()
        .trim()
        .max(160)
        .refine(
          (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
          "Please enter a valid email address."
        )
        .optional()
        .default(""),
      portfolio: optionalUrlSchema,
      otherLinks: z
        .array(
          z.object({
            label: z.string().trim().min(1).max(50),
            url: z
              .string()
              .trim()
              .max(300)
              .refine(
                (val) => /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(val),
                "Other link must be a valid http:// or https:// URL."
              ),
          })
        )
        .max(5, "Maximum 5 other links allowed.")
        .default([]),
    })
    .default({}),

  style: z
    .object({
      theme: z
        .enum(["Navy and Sky", "Minimal Light", "Mono", "Sunset"])
        .default("Navy and Sky"),
      tone: z.enum(["professional", "friendly", "bold"]).default("professional"),
      options: z
        .object({
          githubStats: z.boolean().default(true),
          streak: z.boolean().default(true),
          trophies: z.boolean().default(false),
          activityGraph: z.boolean().default(false),
          typingAnimation: z.boolean().default(true),
          profileViews: z.boolean().default(true),
          openToWork: z.boolean().default(true),
        })
        .default({}),
    })
    .default({}),
});

export const refineInputSchema = z.object({
  currentMarkdown: z
    .string()
    .trim()
    .min(10, "Current markdown cannot be empty.")
    .max(40000, "Current markdown exceeds the maximum length."),
  instruction: z
    .string()
    .trim()
    .min(2, "Please provide a short refinement instruction.")
    .max(1000, "Refinement instruction must be 1000 characters or fewer."),
});
