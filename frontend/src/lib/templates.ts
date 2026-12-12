import type {
  ReadmeFormData,
  ReadmeTemplateId,
  StyleConfig,
} from "@/types/readme";

export interface ReadmeTemplateSpec {
  id: ReadmeTemplateId;
  code: string;
  name: string;
  audience: string;
  description: string;
  sections: string[];
  compatibleStyle: StyleConfig;
  refineInstruction: string;
}

export const README_TEMPLATES: ReadmeTemplateSpec[] = [
  {
    id: "minimal-developer",
    code: "A",
    name: "Minimal Developer",
    audience: "Senior engineers & minimalists",
    description:
      "Plain typographic introduction, compact categorized skills, selected project list, and direct contact links without banner clutter.",
    sections: [
      "Clean introduction",
      "Short professional bio",
      "Skills grouped by category",
      "Selected projects",
      "Contact information",
    ],
    compatibleStyle: {
      theme: "Minimal Light",
      tone: "professional",
      options: {
        githubStats: false,
        streak: false,
        trophies: false,
        activityGraph: false,
        typingAnimation: false,
        profileViews: false,
        openToWork: false,
      },
    },
    refineInstruction:
      "Restructure this README into a Minimal Developer layout: remove decorative banners, typing SVGs, and stat cards; keep only a clean heading, a 2-line bio, skills grouped by category, selected projects as a compact list, and plain contact links.",
  },
  {
    id: "professional-portfolio",
    code: "B",
    name: "Professional Portfolio",
    audience: "Job seekers & product engineers",
    description:
      "Structured career overview pairing a header banner and summary with a two-column featured project showcase, stack, and achievements.",
    sections: [
      "Profile introduction",
      "Professional summary",
      "Featured projects",
      "Technology stack",
      "Experience & achievements",
      "Contact section",
    ],
    compatibleStyle: {
      theme: "Navy and Sky",
      tone: "professional",
      options: {
        githubStats: true,
        streak: true,
        trophies: false,
        activityGraph: false,
        typingAnimation: true,
        profileViews: true,
        openToWork: true,
      },
    },
    refineInstruction:
      "Restructure this README into a Professional Portfolio layout with this exact order: Profile introduction -> Professional summary -> Featured projects (two-column highlights) -> Technology stack -> Experience & achievements -> Contact section.",
  },
  {
    id: "open-source",
    code: "C",
    name: "Open Source Contributor",
    audience: "Maintainers & OSS contributors",
    description:
      "Leads with open-source stewardship, repository contributions, activity graph, and maintainer tooling.",
    sections: [
      "Contribution-focused intro",
      "Open-source projects",
      "Contribution highlights",
      "Technologies & tools",
      "Community involvement",
    ],
    compatibleStyle: {
      theme: "Mono",
      tone: "friendly",
      options: {
        githubStats: true,
        streak: true,
        trophies: false,
        activityGraph: true,
        typingAnimation: false,
        profileViews: true,
        openToWork: false,
      },
    },
    refineInstruction:
      "Restructure this README into an Open Source Contributor layout with this order: Contribution-focused intro -> Open-source projects -> Contribution highlights & GitHub activity -> Technologies & tools -> Community involvement.",
  },
  {
    id: "student-fresher",
    code: "D",
    name: "Student & Fresher",
    audience: "Graduates, interns & early-career",
    description:
      "Places academic background upfront alongside coursework projects, certifications, learning focus, and internship/full-time goals.",
    sections: [
      "Academic introduction",
      "Education",
      "Technical skills",
      "Projects",
      "Certifications",
      "Learning interests & goals",
    ],
    compatibleStyle: {
      theme: "Navy and Sky",
      tone: "friendly",
      options: {
        githubStats: true,
        streak: true,
        trophies: true,
        activityGraph: false,
        typingAnimation: true,
        profileViews: true,
        openToWork: true,
      },
    },
    refineInstruction:
      "Restructure this README into a Student & Fresher layout with this order: Academic introduction -> Education -> Technical skills -> Projects -> Certifications -> Learning interests & Career goals.",
  },
  {
    id: "technical-specialist",
    code: "E",
    name: "Technical Specialist",
    audience: "Systems, ML, DevOps & infra",
    description:
      "Emphasizes deep domain architecture, specialized stack breakdown, systems projects, and technical milestones.",
    sections: [
      "Technical introduction",
      "Specialized technology stack",
      "Engineering projects",
      "Technical achievements",
      "Areas of expertise",
    ],
    compatibleStyle: {
      theme: "Mono",
      tone: "bold",
      options: {
        githubStats: true,
        streak: false,
        trophies: false,
        activityGraph: true,
        typingAnimation: false,
        profileViews: false,
        openToWork: false,
      },
    },
    refineInstruction:
      "Restructure this README into a Technical Specialist layout with this order: Technical introduction -> Specialized technology stack -> Engineering projects -> Technical achievements -> Areas of expertise.",
  },
  {
    id: "founder-builder",
    code: "F",
    name: "Founder & Builder",
    audience: "Indie hackers & technical founders",
    description:
      "Highlights shipped products and ventures first, paired with technical interests, build log projects, and collaboration links.",
    sections: [
      "Product & company intro",
      "Products & ventures",
      "Technical interests",
      "Projects",
      "Contact & collaboration",
    ],
    compatibleStyle: {
      theme: "Sunset",
      tone: "bold",
      options: {
        githubStats: false,
        streak: true,
        trophies: false,
        activityGraph: false,
        typingAnimation: true,
        profileViews: true,
        openToWork: false,
      },
    },
    refineInstruction:
      "Restructure this README into a Founder & Builder layout with this order: Product & company introduction -> Products & ventures -> Technical interests -> Projects -> Contact & collaboration.",
  },
];

export function getTemplateById(id: ReadmeTemplateId): ReadmeTemplateSpec {
  return (
    README_TEMPLATES.find((t) => t.id === id) ?? README_TEMPLATES[1]
  );
}

function formatSkillLines(data: ReadmeFormData): string[] {
  const map: [string, string[]][] = [
    ["Languages", data.skills.languages],
    ["Frontend", data.skills.frontend],
    ["Backend", data.skills.backend],
    ["Databases", data.skills.databases],
    ["AI / ML", data.skills.aiMl],
    ["Cloud", data.skills.cloud],
    ["Dev Tools", data.skills.devTools],
  ];
  return map
    .filter(([, list]) => list.length > 0)
    .map(([label, list]) => `- **${label}:** ${list.join(", ")}`);
}

function formatContactLines(data: ReadmeFormData): string[] {
  const links: string[] = [];
  if (data.contact.portfolio) links.push(`[Portfolio](${data.contact.portfolio})`);
  if (data.contact.linkedin) links.push(`[LinkedIn](${data.contact.linkedin})`);
  if (data.contact.twitter) {
    const handle = data.contact.twitter.startsWith("http")
      ? data.contact.twitter
      : `https://x.com/${data.contact.twitter.replace(/^@/, "")}`;
    links.push(`[X / Twitter](${handle})`);
  }
  if (data.contact.email) links.push(`[Email](mailto:${data.contact.email})`);
  data.contact.otherLinks.forEach((l) => {
    if (l.label && l.url) links.push(`[${l.label}](${l.url})`);
  });
  return links;
}

/**
 * Deterministically build a visibly distinct structural README preview from real form data
 * for any of the 6 templates. Preserves factual accuracy and omits missing sections.
 */
export function buildTemplateDraftMarkdown(
  data: ReadmeFormData,
  templateId: ReadmeTemplateId
): string {
  const name = data.basics.fullName.trim() || "Your Name";
  const role = data.basics.jobTitle.trim() || "Software Engineer";
  const username = data.basics.githubUsername.trim() || "username";
  const location = data.basics.location.trim();
  const tagline = data.basics.tagline.trim();
  const skillLines = formatSkillLines(data);
  const contactLinks = formatContactLines(data);
  const eduText = [data.basics.education.degree, data.basics.education.college]
    .filter(Boolean)
    .join(" — ");

  const projectBullets = data.projects.map((p) => {
    const title = p.repoLink ? `[${p.name}](${p.repoLink})` : `**${p.name}**`;
    const stack = p.techStack.length ? ` · \`${p.techStack.join("`, `")}\`` : "";
    const datePart = p.dates ? ` (${p.dates})` : "";
    return `- ${title}${datePart} — ${p.description}${stack}`;
  });

  const achievementBullets = data.achievements.map((a) => {
    const meta = [a.issuerOrEvent, a.date].filter(Boolean).join(", ");
    const detail = a.detail ? ` — ${a.detail}` : "";
    return `- **${a.title}**${meta ? ` (${meta})` : ""}${detail}`;
  });

  if (templateId === "minimal-developer") {
    const blocks = [
      `# ${name}`,
      `**${role}**${location ? ` · ${location}` : ""}`,
      tagline || "",
      skillLines.length ? `## Skills\n\n${skillLines.join("\n")}` : "",
      projectBullets.length
        ? `## Selected Projects\n\n${projectBullets.join("\n")}`
        : "",
      contactLinks.length ? `## Contact\n\n${contactLinks.join(" · ")}` : "",
    ];
    return blocks.filter(Boolean).join("\n\n");
  }

  if (templateId === "open-source") {
    const blocks = [
      `# ${name} — Open Source & Engineering`,
      `${role}${location ? ` based in ${location}` : ""}. ${tagline || "Maintaining developer tools and contributing to open-source infrastructure."}`,
      projectBullets.length
        ? `## Open-Source Projects\n\n${projectBullets.join("\n")}`
        : "",
      `## Contribution Highlights\n\n- Active repositories under \`github.com/${username}\`\n- Focus on reproducible builds, clean APIs, and documentation`,
      skillLines.length
        ? `## Technologies & Tools\n\n${skillLines.join("\n")}`
        : "",
      contactLinks.length
        ? `## Community & Links\n\n${contactLinks.join(" | ")}`
        : "",
    ];
    return blocks.filter(Boolean).join("\n\n");
  }

  if (templateId === "student-fresher") {
    const blocks = [
      `# ${name}`,
      `Aspiring **${role}**${location ? ` · ${location}` : ""}`,
      tagline || "",
      eduText ? `## Education\n\n- **${eduText}**` : "",
      skillLines.length
        ? `## Technical Skills\n\n${skillLines.join("\n")}`
        : "",
      projectBullets.length
        ? `## Projects\n\n${projectBullets.join("\n")}`
        : "",
      achievementBullets.length
        ? `## Certifications & Awards\n\n${achievementBullets.join("\n")}`
        : "",
      `## Learning Interests & Career Goals\n\n- Exploring production systems and applying for ${role} roles${contactLinks.length ? `\n- Reach out: ${contactLinks.join(" · ")}` : ""}`,
    ];
    return blocks.filter(Boolean).join("\n\n");
  }

  if (templateId === "technical-specialist") {
    const allSkills = Object.values(data.skills).flat();
    const blocks = [
      `# ${name} — ${role}`,
      tagline || `Focused on systems architecture, reliability, and performance.${location ? ` (${location})` : ""}`,
      skillLines.length
        ? `## Specialized Technology Stack\n\n\`\`\`text\n${skillLines.map((l) => l.replace(/\*\*/g, "")).join("\n")}\n\`\`\``
        : "",
      projectBullets.length
        ? `## Engineering Projects\n\n${projectBullets.join("\n")}`
        : "",
      achievementBullets.length
        ? `## Technical Achievements\n\n${achievementBullets.join("\n")}`
        : "",
      allSkills.length
        ? `## Areas of Expertise\n\n${allSkills.slice(0, 6).map((s) => `- ${s}`).join("\n")}`
        : "",
      contactLinks.length ? `## Connect\n\n${contactLinks.join(" · ")}` : "",
    ];
    return blocks.filter(Boolean).join("\n\n");
  }

  if (templateId === "founder-builder") {
    const blocks = [
      `# ${name}`,
      `**${role}** · Building products from zero to production${location ? ` in ${location}` : ""}.`,
      tagline ? `> ${tagline}` : "",
      projectBullets.length
        ? `## Products & Ventures\n\n${projectBullets.join("\n")}`
        : "",
      skillLines.length
        ? `## Technical Interests & Stack\n\n${skillLines.join("\n")}`
        : "",
      achievementBullets.length
        ? `## Milestones\n\n${achievementBullets.join("\n")}`
        : "",
      contactLinks.length
        ? `## Contact & Collaboration\n\n${contactLinks.join(" · ")}`
        : "",
    ];
    return blocks.filter(Boolean).join("\n\n");
  }

  // Default: Professional Portfolio (Template B)
  const blocks = [
    `<div align="center">\n  <h2>${name}</h2>\n  <p><strong>${role}</strong>${location ? ` · ${location}` : ""}</p>\n</div>`,
    `### Professional Summary\n\n${tagline || `${role} focused on building reliable, maintainable software.`}${eduText ? ` Education: ${eduText}.` : ""}`,
    projectBullets.length
      ? `### Featured Projects\n\n${projectBullets.join("\n")}`
      : "",
    skillLines.length
      ? `### Technology Stack\n\n${skillLines.join("\n")}`
      : "",
    achievementBullets.length
      ? `### Experience & Achievements\n\n${achievementBullets.join("\n")}`
      : "",
    contactLinks.length
      ? `### Contact\n\n${contactLinks.join(" · ")}`
      : "",
  ];
  return blocks.filter(Boolean).join("\n\n");
}
