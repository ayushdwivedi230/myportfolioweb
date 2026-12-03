import { Trophy, Code, Cloud, BrainCircuit } from 'lucide-react';
import type { AchievementRecord } from '../types/portfolio';

export const achievements: AchievementRecord[] = [
  {
    id: 'problem-solving',
    title: "Problem Solving",
    date: 'Ongoing',
    description: "Solved 200+ coding problems, strengthening algorithmic thinking and problem-solving fundamentals.",
    icon: Code
  },
  {
    id: 'neural-ninjas',
    title: "Neural Ninjas Hackathon",
    date: 'Apr 2025',
    description: "Awarded 2nd place at the Neural Ninjas Hackathon in April 2025.",
    icon: Trophy
  },
  {
    id: 'aws-workshop',
    title: "AWS Workshop",
    date: 'Date not listed',
    description: "Participated in an AWS workshop focused on cloud computing and AWS services.",
    icon: Cloud
  },
  {
    id: 'ml-seminar',
    title: "Machine Learning Seminar",
    date: 'Feb 2024',
    description: "Attended a machine learning seminar in February 2024, exploring introductory concepts and applications.",
    icon: BrainCircuit
  }
];
