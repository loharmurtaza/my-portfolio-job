export interface SkillItem {
  name: string;
  percentage: number;
}

export interface SkillCategory {
  id: string;
  category: string;
  icon: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  position: string;
  company: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  technologies: string[];
  link: string;
  githubRepo?: string;
  highlights?: string[];
}

export interface ProjectCategory {
  category: string;
  projects: ProjectItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  certificateLink: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlight: string;
  coursework: string;
  thesis: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
  icon: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  social: SocialLink[];
}

export interface SiteConfig {
  site: {
    title: string;
    description: string;
    author: string;
    location: string;
    email: string;
    phone: string;
  };
  hero: {
    title: string;
    subtitle: string;
    experience: string;
    openTo: string;
  };
  stats: Array<{
    id: string;
    number: string;
    label: string;
  }>;
  contact: ContactInfo;
  footer: string;
}
