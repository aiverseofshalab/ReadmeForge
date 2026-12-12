import type { ReadmeFormData } from "@/types/readme";

export const EMPTY_FORM_DATA: ReadmeFormData = {
  basics: {
    fullName: "",
    githubUsername: "",
    jobTitle: "",
    tagline: "",
    location: "",
    education: {
      degree: "",
      college: "",
    },
  },
  skills: {
    languages: [],
    frontend: [],
    backend: [],
    databases: [],
    aiMl: [],
    cloud: [],
    devTools: [],
  },
  projects: [],
  achievements: [],
  contact: {
    linkedin: "",
    twitter: "",
    email: "",
    portfolio: "",
    otherLinks: [],
  },
  style: {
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
};

export const EXAMPLE_FORM_DATA: ReadmeFormData = {
  basics: {
    fullName: "Aarav Mehta",
    githubUsername: "aaravmehta",
    jobTitle: "Software Engineer",
    tagline: "Building low-latency backend services and reliable web interfaces.",
    location: "Bengaluru, India",
    education: {
      degree: "B.Tech in Computer Science",
      college: "NIT Surathkal",
    },
  },
  skills: {
    languages: ["TypeScript", "Go", "Python", "SQL"],
    frontend: ["React", "Next.js", "Tailwind CSS"],
    backend: ["Node.js", "Express", "FastAPI"],
    databases: ["PostgreSQL", "Redis"],
    aiMl: ["Anthropic API", "PyTorch"],
    cloud: ["AWS", "Docker", "Vercel"],
    devTools: ["Git", "GitHub Actions", "Linux"],
  },
  projects: [
    {
      id: "proj-1",
      name: "PulseQueue",
      dates: "Jan 2025 – Present",
      description:
        "Distributed task queue with dead-letter retries, backpressure controls, and a real-time Prometheus metrics exporter.",
      techStack: ["Go", "Redis", "Docker"],
      repoLink: "https://github.com/aaravmehta/pulsequeue",
      status: "live",
    },
    {
      id: "proj-2",
      name: "TraceLens",
      dates: "Aug 2024 – Dec 2024",
      description:
        "Lightweight OpenTelemetry span inspector and latency flamegraph viewer for local microservice debugging.",
      techStack: ["TypeScript", "Next.js", "PostgreSQL"],
      repoLink: "https://github.com/aaravmehta/tracelens",
      status: "in progress",
    },
  ],
  achievements: [
    {
      id: "ach-1",
      category: "hackathon",
      title: "1st Place, FinTech Systems Track",
      issuerOrEvent: "IndiaHacks",
      date: "Nov 2024",
      detail: "Designed an idempotent settlement ledger handling 4,000 simulated transactions per second.",
    },
    {
      id: "ach-2",
      category: "certification",
      title: "AWS Certified Developer – Associate",
      issuerOrEvent: "Amazon Web Services",
      date: "Jul 2024",
      detail: "",
    },
  ],
  contact: {
    linkedin: "https://linkedin.com/in/aaravmehta",
    twitter: "https://x.com/aaravmehta",
    email: "aarav@example.com",
    portfolio: "https://aaravmehta.dev",
    otherLinks: [
      {
        id: "link-1",
        label: "Technical Blog",
        url: "https://notes.aaravmehta.dev",
      },
    ],
  },
  style: {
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
};

export const DEMO_MARKDOWN_PREVIEW = `<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0B2545&height=200&section=header&text=Aarav%20Mehta&fontSize=42&fontColor=F8FAFC&desc=Software%20Engineer&descAlignY=65" alt="Aarav Mehta header banner" width="100%" />
</div>

<div align="center">
  <img src="https://img.shields.io/badge/Open%20to%20Work-Available-38BDF8?style=flat-square&labelColor=13315C" alt="Open to Work badge" />
  <img src="https://img.shields.io/badge/Location-Bengaluru%2C%20India-13315C?style=flat-square&labelColor=0B2545" alt="Location badge" />
</div>

### About Me

Software Engineer based in Bengaluru, India, focused on low-latency backend services and reliable web interfaces. Graduated with a B.Tech in Computer Science from NIT Surathkal.

\`\`\`ts
const developer = {
  name: "Aarav Mehta",
  role: "Software Engineer",
  location: "Bengaluru, India",
  focus: ["Distributed Systems", "TypeScript", "Go"],
};
\`\`\`

### Featured Projects

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>PulseQueue</strong> (Live)<br/>
      Distributed task queue with dead-letter retries, backpressure controls, and Prometheus metrics.<br/><br/>
      <code>Go</code> <code>Redis</code> <code>Docker</code>
    </td>
    <td width="50%" valign="top">
      <strong>TraceLens</strong> (In Progress)<br/>
      Lightweight OpenTelemetry span inspector and latency flamegraph viewer for microservices.<br/><br/>
      <code>TypeScript</code> <code>Next.js</code> <code>PostgreSQL</code>
    </td>
  </tr>
</table>

### Tech Stack

- **Languages:** TypeScript, Go, Python, SQL
- **Frontend:** React, Next.js, Tailwind CSS
- **Backend & Data:** Node.js, Express, FastAPI, PostgreSQL, Redis
- **Cloud & Tools:** AWS, Docker, Vercel, Git, GitHub Actions
`;
