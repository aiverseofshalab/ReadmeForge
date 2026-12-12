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
  layoutTag: string;
  accentHex: string;
  headerBg: string;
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
      "Plain typographic heading, concise two-line bio, categorized inline-code skills, clean project list, and direct contact links without banners.",
    layoutTag: "Typography-first",
    accentHex: "#18181B",
    headerBg: "#F4F3F0",
    sections: [
      "Clean introduction",
      "Short professional bio",
      "Skills by category",
      "Selected projects",
      "Contact links",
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
      "Restructure this README into a Minimal Developer layout: remove decorative banners, typing SVGs, and stat cards; keep only a clean heading, a concise 2-line bio, categorized skills with inline code, selected projects as a compact list, and plain contact links.",
  },
  {
    id: "professional-portfolio",
    code: "B",
    name: "Professional Portfolio",
    audience: "Product & full-stack engineers",
    description:
      "Centered header banner and status badges, executive summary, two-column HTML project grid, categorized stack, achievements, and stats.",
    layoutTag: "2-col project grid",
    accentHex: "#38BDF8",
    headerBg: "#0B2545",
    sections: [
      "Header banner & badges",
      "Professional summary",
      "Featured projects (2-col)",
      "Technology stack",
      "Achievements",
      "Contact",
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
      "Restructure this README into a Professional Portfolio layout: centered header banner -> status badges -> Professional summary -> two-column HTML table of Featured Projects -> Technology stack -> Experience & achievements -> Contact section.",
  },
  {
    id: "open-source",
    code: "C",
    name: "Open Source Contributor",
    audience: "Maintainers & OSS contributors",
    description:
      "Leads with maintainer focus, open-source repositories, contribution highlights, activity metrics, and a tools reference table.",
    layoutTag: "Contribution-led",
    accentHex: "#A1A1AA",
    headerBg: "#18181B",
    sections: [
      "Contribution intro",
      "Open-source projects",
      "Contribution highlights",
      "Technologies & tools",
      "Community links",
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
      "Restructure this README into an Open Source Contributor layout: contribution-focused intro & blockquote -> Open-source projects -> Contribution highlights & GitHub activity -> Technologies & tools table -> Community involvement.",
  },
  {
    id: "student-fresher",
    code: "D",
    name: "Student & Fresher",
    audience: "Graduates, interns & early-career",
    description:
      "Highlights degree and university upfront, followed by technical skills, coursework projects, certifications, and a career goals code block.",
    layoutTag: "Education-first",
    accentHex: "#2F5BEA",
    headerBg: "#EFF4FF",
    sections: [
      "Academic intro",
      "Education",
      "Technical skills",
      "Projects",
      "Certifications",
      "Learning & career goals",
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
      "Restructure this README into a Student & Fresher layout: Academic introduction -> Education -> Technical skills -> Projects -> Certifications -> Learning interests & Career goals code block.",
  },
  {
    id: "technical-specialist",
    code: "E",
    name: "Technical Specialist",
    audience: "Systems, ML, DevOps & infra",
    description:
      "Domain-oriented layout with a specialized technology matrix table, deep engineering builds, milestones, and core areas of expertise.",
    layoutTag: "Domain matrix",
    accentHex: "#22C55E",
    headerBg: "#111317",
    sections: [
      "Technical intro",
      "Specialized stack table",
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
      "Restructure this README into a Technical Specialist layout: Technical introduction -> Specialized technology stack Markdown table -> Engineering projects -> Technical achievements -> Areas of expertise.",
  },
  {
    id: "founder-builder",
    code: "F",
    name: "Founder & Builder",
    audience: "Indie hackers & technical founders",
    description:
      "Opens with product vision, showcases shipped ventures in a structured table, shares technical interests, and invites collaboration.",
    layoutTag: "Ventures table",
    accentHex: "#FB923C",
    headerBg: "#431407",
    sections: [
      "Product & company intro",
      "Products & ventures",
      "Technical interests",
      "Selected builds",
      "Collaboration",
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
      "Restructure this README into a Founder & Builder layout: Product & company introduction -> Products & ventures table -> Technical interests -> Projects -> Contact & collaboration.",
  },
];

export function getTemplateById(id: ReadmeTemplateId): ReadmeTemplateSpec {
  return README_TEMPLATES.find((t) => t.id === id) ?? README_TEMPLATES[1];
}

function getSkillEntries(data: ReadmeFormData): [string, string[]][] {
  const entries: [string, string[]][] = [
    ["Languages", data.skills.languages],
    ["Frontend", data.skills.frontend],
    ["Backend", data.skills.backend],
    ["Databases", data.skills.databases],
    ["AI / ML", data.skills.aiMl],
    ["Cloud", data.skills.cloud],
    ["Dev Tools", data.skills.devTools],
  ];
  return entries.filter(([, list]) => list.length > 0);
}

function formatContactLinks(data: ReadmeFormData): string[] {
  const links: string[] = [];
  if (data.contact.portfolio) links.push(`[Website](${data.contact.portfolio})`);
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
 * Build genuinely distinct structural README markdown for each of the 6 templates
 * using real user form data. Omits empty sections cleanly.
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
  const skillEntries = getSkillEntries(data);
  const contactLinks = formatContactLinks(data);
  const eduText = [data.basics.education.degree, data.basics.education.college]
    .filter(Boolean)
    .join(" — ");

  // 1. MINIMAL DEVELOPER — Clean typography, inline code skills, compact links
  if (templateId === "minimal-developer") {
    const skillBlock = skillEntries
      .map(
        ([label, items]) =>
          `- **${label}:** ${items.map((i) => `\`${i}\``).join(" ")}`
      )
      .join("\n");

    const projectBlock = data.projects
      .map((p) => {
        const title = p.repoLink ? `[${p.name}](${p.repoLink})` : `**${p.name}**`;
        const stack = p.techStack.length ? ` (${p.techStack.join(", ")})` : "";
        return `- ${title}${stack} — ${p.description}`;
      })
      .join("\n");

    return [
      `# ${name}`,
      `${role}${location ? ` · ${location}` : ""}${tagline ? `\n\n${tagline}` : ""}`,
      skillBlock ? `## Skills\n\n${skillBlock}` : "",
      projectBlock ? `## Selected Projects\n\n${projectBlock}` : "",
      contactLinks.length ? `## Contact\n\n${contactLinks.join(" · ")}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  // 2. PROFESSIONAL PORTFOLIO — Banner, badges, 2-column HTML project table, categorized stack
  if (templateId === "professional-portfolio") {
    const encodedName = encodeURIComponent(name);
    const encodedRole = encodeURIComponent(role);
    const bannerHtml = `<div align="center">\n  <img src="https://capsule-render.vercel.app/api?type=waving&color=0B2545&height=170&section=header&text=${encodedName}&fontSize=38&fontColor=F8FAFC&desc=${encodedRole}&descAlignY=66" alt="${name} header banner" width="100%" />\n</div>`;

    const badges: string[] = [];
    if (data.style.options.openToWork) {
      badges.push(
        `<img src="https://img.shields.io/badge/Open%20to%20Work-Available-38BDF8?style=flat-square&labelColor=13315C" alt="Open to Work" />`
      );
    }
    if (location) {
      badges.push(
        `<img src="https://img.shields.io/badge/Location-${encodeURIComponent(
          location
        )}-13315C?style=flat-square&labelColor=0B2545" alt="Location ${location}" />`
      );
    }
    const badgeBlock = badges.length
      ? `<div align="center">\n  ${badges.join("\n  ")}\n</div>`
      : "";

    const rows: string[] = [];
    for (let i = 0; i < data.projects.length; i += 2) {
      const left = data.projects[i];
      const right = data.projects[i + 1];
      const renderCell = (p: typeof left) => {
        if (!p) return `<td width="50%"></td>`;
        const link = p.repoLink
          ? `<a href="${p.repoLink}"><strong>${p.name}</strong></a>`
          : `<strong>${p.name}</strong>`;
        const stack = p.techStack.map((s) => `<code>${s}</code>`).join(" ");
        return `<td width="50%" valign="top">\n      ${link} (${p.status})<br/>\n      ${p.description}<br/><br/>\n      ${stack}\n    </td>`;
      };
      rows.push(`  <tr>\n    ${renderCell(left)}\n    ${renderCell(right)}\n  </tr>`);
    }
    const projectsTable = rows.length
      ? `### Featured Projects\n\n<table>\n${rows.join("\n")}\n</table>`
      : "";

    const skillBlock = skillEntries
      .map(([label, items]) => `- **${label}:** ${items.join(", ")}`)
      .join("\n");

    const achBlock = data.achievements
      .map(
        (a) =>
          `- **${a.title}**${
            a.issuerOrEvent || a.date
              ? ` — ${[a.issuerOrEvent, a.date].filter(Boolean).join(", ")}`
              : ""
          }`
      )
      .join("\n");

    return [
      bannerHtml,
      badgeBlock,
      `### Professional Summary\n\n${
        tagline || `${role}${location ? ` based in ${location}` : ""}.`
      }${eduText ? ` Education: ${eduText}.` : ""}`,
      projectsTable,
      skillBlock ? `### Technology Stack\n\n${skillBlock}` : "",
      achBlock ? `### Experience & Achievements\n\n${achBlock}` : "",
      contactLinks.length ? `### Contact\n\n${contactLinks.join(" · ")}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  // 3. OPEN SOURCE CONTRIBUTOR — Blockquote mission, OSS repos, contribution highlights, tool table
  if (templateId === "open-source") {
    const projectBlock = data.projects
      .map((p) => {
        const title = p.repoLink ? `[${p.name}](${p.repoLink})` : `**${p.name}**`;
        const stack = p.techStack.map((s) => `\`${s}\``).join(" ");
        return `#### ${title} — *${p.status}*\n${p.description}\n\n${stack}`;
      })
      .join("\n\n");

    const toolTable = skillEntries.length
      ? `### Technologies & Tools\n\n| Area | Stack |\n|---|---|\n${skillEntries
          .map(([label, items]) => `| **${label}** | ${items.join(", ")} |`)
          .join("\n")}`
      : "";

    return [
      `# ${name} · Open Source`,
      `> ${
        tagline ||
        `${role} contributing to open-source tooling, libraries, and developer infrastructure.`
      }`,
      projectBlock ? `### Open-Source Projects\n\n${projectBlock}` : "",
      `### Contribution Highlights\n\n- Maintainer & contributor at [github.com/${username}](https://github.com/${username})\n- Focused on clean issue triage, documentation, and reproducible releases`,
      toolTable,
      contactLinks.length
        ? `### Community Involvement\n\n${contactLinks.join(" | ")}`
        : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  // 4. STUDENT & FRESHER — Education upfront, skills, projects, certifications, goals code block
  if (templateId === "student-fresher") {
    const skillBlock = skillEntries
      .map(([label, items]) => `- **${label}:** ${items.join(" · ")}`)
      .join("\n");

    const projectBlock = data.projects
      .map((p, idx) => {
        const link = p.repoLink ? `[${p.name}](${p.repoLink})` : `**${p.name}**`;
        const stack = p.techStack.length ? ` — \`${p.techStack.join("`, `")}\`` : "";
        return `${idx + 1}. ${link}${p.dates ? ` (${p.dates})` : ""}${stack}\n   ${p.description}`;
      })
      .join("\n");

    const certBlock = data.achievements
      .map(
        (a) =>
          `- **${a.title}** (${a.category}${
            a.issuerOrEvent ? `, ${a.issuerOrEvent}` : ""
          }${a.date ? ` · ${a.date}` : ""})`
      )
      .join("\n");

    const focusItems = Object.values(data.skills).flat().slice(0, 3);
    const goalsCode = `\`\`\`ts\nconst learningAndGoals = {\n  targetRole: "${role}",\n  currentlyExploring: ${JSON.stringify(
      focusItems.length ? focusItems : ["System Design", "Cloud Infrastructure"]
    )},\n  openToInternshipsAndFullTime: ${data.style.options.openToWork},\n};\n\`\`\``;

    return [
      `# Hi, I'm ${name}`,
      `Aspiring **${role}**${location ? ` from ${location}` : ""}. ${tagline}`,
      eduText ? `## Education\n\n- **${eduText}**` : "",
      skillBlock ? `## Technical Skills\n\n${skillBlock}` : "",
      projectBlock ? `## Projects\n\n${projectBlock}` : "",
      certBlock ? `## Certifications & Awards\n\n${certBlock}` : "",
      `## Learning Interests & Career Goals\n\n${goalsCode}`,
      contactLinks.length ? `## Connect\n\n${contactLinks.join(" · ")}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  // 5. TECHNICAL SPECIALIST — Architecture intro, stack matrix table, engineering projects, expertise
  if (templateId === "technical-specialist") {
    const stackMatrix = skillEntries.length
      ? `## Specialized Technology Stack\n\n| Domain | Primary Stack |\n|---|---|\n${skillEntries
          .map(
            ([label, items]) =>
              `| ${label} | ${items.map((i) => `\`${i}\``).join(" ")} |`
          )
          .join("\n")}`
      : "";

    const projectBlock = data.projects
      .map((p) => {
        const title = p.repoLink ? `[${p.name}](${p.repoLink})` : p.name;
        const meta = [p.dates, p.status].filter(Boolean).join(" · ");
        return `### ${title}${meta ? ` (${meta})` : ""}\n${p.description}\n\n- Stack: ${
          p.techStack.join(", ") || "N/A"
        }`;
      })
      .join("\n\n");

    const achBlock = data.achievements
      .map(
        (a) =>
          `- **${a.title}**${a.detail ? ` — ${a.detail}` : ""}`
      )
      .join("\n");

    const expertise = Object.values(data.skills).flat().slice(0, 6);

    return [
      `# ${name} — ${role}`,
      tagline ||
        `Systems and architecture specialist${location ? ` based in ${location}` : ""}.`,
      stackMatrix,
      projectBlock ? `## Engineering Projects\n\n${projectBlock}` : "",
      achBlock ? `## Technical Achievements\n\n${achBlock}` : "",
      expertise.length
        ? `## Areas of Expertise\n\n${expertise.map((e) => `- ${e}`).join("\n")}`
        : "",
      contactLinks.length ? `## Links\n\n${contactLinks.join(" · ")}` : "",
    ]
      .filter(Boolean)
      .join("\n\n");
  }

  // 6. FOUNDER & BUILDER — Product intro, ventures table, technical interests, collaboration
  const venturesTable = data.projects.length
    ? `## Products & Ventures\n\n| Product | Status | Stack | Overview |\n|---|---|---|---|\n${data.projects
        .map((p) => {
          const title = p.repoLink ? `[${p.name}](${p.repoLink})` : `**${p.name}**`;
          return `| ${title} | ${p.status} | ${p.techStack.slice(0, 3).join(", ")} | ${p.description} |`;
        })
        .join("\n")}`
    : "";

  const interestsList = skillEntries
    .map(([label, items]) => `- **${label}:** ${items.join(", ")}`)
    .join("\n");

  const milestones = data.achievements
    .map((a) => `- **${a.title}**${a.date ? ` (${a.date})` : ""}`)
    .join("\n");

  return [
    `# ${name}`,
    `**${role}** · Shipping products from concept to production${
      location ? ` in ${location}` : ""
    }.`,
    tagline ? `> ${tagline}` : "",
    venturesTable,
    interestsList ? `## Technical Interests\n\n${interestsList}` : "",
    milestones ? `## Milestones\n\n${milestones}` : "",
    contactLinks.length
      ? `## Contact & Collaboration\n\n${contactLinks.join(" · ")}`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
