export type ProjectStatus = "live" | "in progress" | "private";

export type AchievementCategory = "hackathon" | "certification" | "award";

export type ReadmeTheme = "Navy and Sky" | "Minimal Light" | "Mono" | "Sunset";

export type ReadmeTone = "professional" | "friendly" | "bold";

export type ReadmeTemplateId =
  | "minimal-developer"
  | "professional-portfolio"
  | "open-source"
  | "student-fresher"
  | "technical-specialist"
  | "founder-builder";

export type SkillCategoryKey =
  | "languages"
  | "frontend"
  | "backend"
  | "databases"
  | "aiMl"
  | "cloud"
  | "devTools";

export interface EducationInfo {
  degree: string;
  college: string;
}

export interface BasicsInfo {
  fullName: string;
  githubUsername: string;
  jobTitle: string;
  tagline: string;
  location: string;
  education: EducationInfo;
}

export interface SkillsInfo {
  languages: string[];
  frontend: string[];
  backend: string[];
  databases: string[];
  aiMl: string[];
  cloud: string[];
  devTools: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  dates: string;
  description: string;
  techStack: string[];
  repoLink: string;
  status: ProjectStatus;
}

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  title: string;
  issuerOrEvent: string;
  date: string;
  detail: string;
}

export interface OtherLinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ContactInfo {
  linkedin: string;
  twitter: string;
  email: string;
  portfolio: string;
  otherLinks: OtherLinkItem[];
}

export interface StyleOptions {
  githubStats: boolean;
  streak: boolean;
  trophies: boolean;
  activityGraph: boolean;
  typingAnimation: boolean;
  profileViews: boolean;
  openToWork: boolean;
}

export interface StyleConfig {
  theme: ReadmeTheme;
  tone: ReadmeTone;
  options: StyleOptions;
}

export interface ReadmeFormData {
  basics: BasicsInfo;
  skills: SkillsInfo;
  projects: ProjectItem[];
  achievements: AchievementItem[];
  contact: ContactInfo;
  style: StyleConfig;
}

export type WizardStepIndex = 0 | 1 | 2 | 3 | 4 | 5;
