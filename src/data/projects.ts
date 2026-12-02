import type { Project } from '../types';

/**
 * Production / Serious Projects displayed on the main portfolio front page.
 */
export const seriousProjects: Project[] = [
  {
    id: 'studguide',
    title: 'StudGuide',
    description:
      'Interactive EdTech learning platform helping students discover courses, access structured study resources, and engage with modern digital education.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'EdTech'],
    category: 'Frontend',
    demoUrl: 'https://stud-guide.vercel.app',
    image: '/projects/studguide.webp',
    featured: true,
  },
  {
    id: 'property-beacon',
    title: 'PropertyBeacon',
    description:
      'Digital property, hostel, and apartment management & discovery platform for the Nigerian rental housing market, built for TECHNOMUS LIMITED with landlord tools for properties, rooms, tenants, rent tracking, and a dedicated TypeScript backend API.',
    tags: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'TECHNOMUS LIMITED'],
    category: 'Full Stack',
    demoUrl: 'https://propertybeacon.vercel.app/',
    image: '/projects/propertybeacon.webp',
    featured: true,
  },
  {
    id: 'agrolink',
    title: 'AgroLink',
    description:
      'Full-stack agricultural marketplace and supply chain management platform built for TECHNOMUS LIMITED to connect Nigerian farmers directly to modern buyers.',
    tags: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'TECHNOMUS LIMITED'],
    category: 'Full Stack',
    demoUrl: 'https://agrolink-eight.vercel.app',
    image: '/projects/agrolink.webp',
    featured: true,
  },
  {
    id: 'tabtc',
    title: 'TABTC College Tutorial Portal',
    description:
      'Student and tutorial management web platform designed to organize college tutorial cohorts, schedules, and student records.',
    tags: ['TypeScript', 'React', 'Tailwind CSS'],
    category: 'Full Stack',
    demoUrl: 'https://tabtc.vercel.app/',
  },
  {
    id: 'writers-circle',
    title: "Writer's Circle",
    description:
      'Virtual home where writers can explore live sessions, connect with a global community, and access curated resources for creative growth.',
    tags: ['React', 'JavaScript', 'Community', 'Web App'],
    category: 'Frontend',
    demoUrl: 'https://writers-circle-six.vercel.app/',
    githubUrl: 'https://github.com/Bensonisaiah/writers-circle',
  },
  {
    id: 'task-flow',
    title: 'TASK-FLOW',
    description:
      'Collaborative planning and task-management web application built to streamline team workflows and daily productivity.',
    tags: ['JavaScript', 'React', 'Productivity'],
    category: 'Frontend',
    demoUrl: 'https://task-flow-khaki-ten.vercel.app/',
  },
];

/**
 * Learning & Training Projects (SIWES I & HNG) displayed on the dedicated Learning Projects page.
 */
export const learningProjects: Project[] = [
  {
    id: 'medlab',
    title: 'MedLab',
    description:
      'Responsive medical laboratory web application built during SIWES I at Software Laboratory, OAU, focusing on clean semantic markup and accessible UI.',
    tags: ['HTML5', 'CSS3', 'Responsive UI', 'SIWES I'],
    category: 'Frontend',
    demoUrl: '#',
    githubUrl: 'https://github.com/Bensonisaiah/MedLab',
  },
  {
    id: 'invoice-management-app',
    title: 'Invoice Management App',
    description:
      'TypeScript invoice tracking and billing management application built for HNG with structured form workflows and clean status filtering.',
    tags: ['TypeScript', 'React', 'Tailwind CSS', 'HNG'],
    category: 'Frontend',
    demoUrl: 'https://invoice-management-app-flax.vercel.app/',
    githubUrl: 'https://github.com/Bensonisaiah/Invoice-Management-App',
  },
  {
    id: 'todo-card',
    title: 'Todo Card',
    description:
      'Interactive task management card interface built for HNG with clean state updates and responsive styling.',
    tags: ['JavaScript', 'UI/UX', 'HNG'],
    category: 'Frontend',
    demoUrl: '#',
    githubUrl: 'https://github.com/Bensonisaiah/Todo-card',
  },
  {
    id: 'my-profile-card',
    title: 'My Profile Card',
    description:
      'Accessible, responsive profile card built for HNG featuring live epoch time updates and interactive avatar upload.',
    tags: ['HTML5', 'CSS3', 'Accessibility', 'HNG'],
    category: 'Frontend',
    demoUrl: '#',
    githubUrl: 'https://github.com/Bensonisaiah/My-Profile-Card',
  },
];
