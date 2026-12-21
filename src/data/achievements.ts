import { Cloud, Code, ShieldCheck, Trophy } from 'lucide-react';
import type { AchievementRecord } from '../types/portfolio';

export const achievements: AchievementRecord[] = [
  {
    id: 'neural-ninjas',
    title: 'Hackathon Runner-Up',
    description: 'Secured 2nd place at the Neural Ninjas Hackathon in April 2025, demonstrating collaborative problem-solving and rapid application development.',
    icon: Trophy,
  },
  {
    id: 'end-to-end-development',
    title: 'End-to-End Application Development',
    description: 'Built and deployed multiple full-stack applications, including a real-time messaging platform, a ticket booking system and an e-commerce order fulfillment orchestrator.',
    icon: Code,
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud & Infrastructure Experience',
    description: 'Gained hands-on experience with AWS, Microsoft Azure, Docker and Kubernetes through application deployments, cloud networking and infrastructure configuration.',
    icon: Cloud,
  },
  {
    id: 'software-quality-security',
    title: 'Software Quality & Security',
    description: 'Implemented authentication, API validation, automated testing, rate limiting and security improvements across full-stack projects.',
    icon: ShieldCheck,
  },
];
