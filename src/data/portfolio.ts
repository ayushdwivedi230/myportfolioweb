import { NavigationLink, SocialLink } from '../types/portfolio';

export const personalInfo = {
  name: 'Ayush Dwivedi',
  initials: 'AD',
  email: 'ayushdwivedi.2302@gmail.com',
  resumePath: '/assets/AyushDwivediCV.pdf',
  github: 'https://github.com/ayushdwivedi230',
  linkedin: 'https://www.linkedin.com/in/ayush-dwivedi-47b18225b/',
  photoPath: '/profile.webp',
  roles: ['Full-Stack Developer', 'Cloud Computing Enthusiast'] as const,
};

export const navigation: NavigationLink[] = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Tech Stack', href: '#skills' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: personalInfo.github },
  { label: 'LinkedIn', href: personalInfo.linkedin },
];
