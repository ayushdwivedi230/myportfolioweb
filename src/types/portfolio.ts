export interface NavigationLink {
  label: string;
  href: `#${string}`;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Technology {
  name: string;
  category: 'Programming' | 'Frontend' | 'Backend' | 'Databases' | 'Cloud & DevOps' | 'Tools';
  icon: string;
  color: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  image: string;
  alt: string;
  verificationUrl?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
  smallSrc?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  highlights: string[];
  github?: string;
  demo?: string;
  download?: string;
  screenshots: ProjectScreenshot[];
  overview: string;
  architecture: string[];
  problem: string;
  scope: string;
  flow: string[];
  validation: string;
  takeaway: string;
  engineering: string[];
  visualization: 'booking' | 'orchestration' | 'chat';
}

export interface EducationRecord {
  degree: string;
  institution: string;
  location: string;
  period: string;
  detail: string;
  discrepancy?: string;
}

export interface TrainingRecord {
  title: string;
  organization: string;
  period: string;
  certificateId?: string;
  points: string[];
}

export interface AchievementRecord {
  id: string;
  title: string;
  date: string;
  description: string;
  icon: LucideIcon;
}
import type { LucideIcon } from 'lucide-react';
