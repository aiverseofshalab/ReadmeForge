import type { SkillCategoryKey } from "@/types/readme";

export interface SkillCategoryMeta {
  key: SkillCategoryKey;
  label: string;
  placeholder: string;
  suggestions: string[];
}

export const SKILL_CATEGORIES: SkillCategoryMeta[] = [
  {
    key: "languages",
    label: "Languages",
    placeholder: "Add a language, e.g. TypeScript",
    suggestions: ["TypeScript", "JavaScript", "Python", "Go", "Rust", "Java", "C++", "SQL"],
  },
  {
    key: "frontend",
    label: "Frontend",
    placeholder: "Add a frontend tool, e.g. Next.js",
    suggestions: ["React", "Next.js", "Tailwind CSS", "Vue", "Svelte", "Framer Motion", "HTML/CSS"],
  },
  {
    key: "backend",
    label: "Backend",
    placeholder: "Add a backend framework, e.g. Express",
    suggestions: ["Node.js", "Express", "FastAPI", "Django", "Spring Boot", "GraphQL", "REST APIs"],
  },
  {
    key: "databases",
    label: "Databases",
    placeholder: "Add a database, e.g. PostgreSQL",
    suggestions: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "SQLite", "Supabase", "Prisma"],
  },
  {
    key: "aiMl",
    label: "AI / ML",
    placeholder: "Add an AI or ML tool, e.g. PyTorch",
    suggestions: ["PyTorch", "TensorFlow", "Anthropic API", "LangChain", "scikit-learn", "Hugging Face"],
  },
  {
    key: "cloud",
    label: "Cloud & Infrastructure",
    placeholder: "Add a cloud platform, e.g. AWS",
    suggestions: ["AWS", "Docker", "Kubernetes", "Vercel", "Render", "GCP", "Terraform"],
  },
  {
    key: "devTools",
    label: "Developer tools",
    placeholder: "Add a tool, e.g. Git",
    suggestions: ["Git", "GitHub Actions", "Linux", "Playwright", "Vitest", "Figma", "Postman"],
  },
];
