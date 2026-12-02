import type { ExperienceItem } from '../types';

const CAREER_START_YEAR = 2024;
const CAREER_START_MONTH = 7; // 0-indexed: 7 = August 2024 (1 year prior to SIWES I)

/**
 * Dynamically calculates completed years of experience
 * from August 2024 to the current date.
 */
export function getYearsOfExperience(now: Date = new Date()): number {
  const totalMonths =
    (now.getFullYear() - CAREER_START_YEAR) * 12 +
    (now.getMonth() - CAREER_START_MONTH) +
    1;
  return Math.max(1, Math.floor(totalMonths / 12));
}

export const experiences: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Web Developer',
    company: 'Digitalzooks · Full-time · Abuja, Nigeria (Remote)',
    period: 'Apr 2026 - Present',
    description: [
      'Architect and ship responsive, production-grade web applications tailored to client and business requirements.',
      'Build reusable UI components and clean frontend architectures optimized for speed, accessibility, and SEO.',
      'Collaborate remotely with cross-functional stakeholders to iterate rapidly and maintain high code quality.',
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'REST APIs', 'Git'],
  },
  {
    id: 'exp-2',
    role: 'Software Engineer',
    company: 'TECHNOMUS LIMITED · Part-time · Ife, Osun State (On-site)',
    period: 'Apr 2026 - Present',
    description: [
      'Contribute to full-stack software design and end-to-end feature implementation across web platforms.',
      'Design and integrate scalable backend APIs, database schemas, and responsive frontend interfaces.',
      'Partner with on-site engineering teams on system architecture, code reviews, and debugging.',
    ],
    technologies: ['Full-Stack Development', 'Software Design', 'React', 'Node.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'exp-3',
    role: 'Frontend Developer',
    company: 'Klosanow · Remote',
    period: 'Jul 2025 - Present',
    description: [
      'Develop modern, mobile-first user interfaces and interactive product workflows for a remote product team.',
      'Integrate RESTful backend services, manage client-side state, and ensure smooth cross-browser performance.',
      'Translate product designs into clean, maintainable components with consistent visual polish.',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'REST APIs', 'Git'],
  },
  {
    id: 'exp-4',
    role: 'Frontend Developer',
    company: 'GB Software Technologies · Full-time · Hybrid',
    period: 'Nov 2024 - Present',
    description: [
      'Engineer scalable frontend features and responsive web interfaces across multiple company software products.',
      'Collaborate in a hybrid engineering environment on software development lifecycle, UI/UX refinement, and testing.',
      'Optimize component rendering, state management, and web asset performance for production deployments.',
    ],
    technologies: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Web Technologies', 'Git'],
  },
  {
    id: 'exp-5',
    role: 'Frontend Developer (SIWES I)',
    company: 'Software Laboratory, OAU',
    period: 'Aug 2025 - Nov 2025',
    description: [
      'Completed SIWES I industrial training developing practical frontend web applications in an academic software lab.',
      'Built responsive layouts, form validation, and interactive UI components using modern web standards.',
      'Participated in peer code reviews, debugging sessions, and collaborative version control workflows.',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Git'],
  },
];
