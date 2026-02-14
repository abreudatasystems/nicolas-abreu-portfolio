
export type Language = 'pt' | 'en';

export interface NavLink {
  name: string;
  href: string;
}

export interface Metric {
  label: string;
  value: number;
  suffix: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  company: string;
  context: string;
  challenge: string;
  solution: string;
  impact: string;
  tags: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  company?: string;
  description: string;
}

export interface StrategicExperience {
  company: string;
  location: string;
  role: string;
  period: string;
  bullets: string[];
}

export interface AuthorityBadge {
  title: string;
  issuer: string;
}

// Added missing types used in constants.tsx
export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  icon: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
}

export interface Certification {
  title: string;
  issuer: string;
}
