import type { PersonalInfo } from '../types';
import { getYearsOfExperience } from './experience';
import { learningProjects, seriousProjects } from './projects';
import { skillCategories } from './skills';

const totalSkills = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);
const totalProjects = seriousProjects.length + learningProjects.length;

export const personalInfo: PersonalInfo = {
  name: 'Benson Isaiah',
  title: 'Full Stack Software Engineer',
  tagline: 'Crafting responsive, high-performance web applications with clean code and modern architecture.',
  location: 'Nigeria',
  email: 'isaiahobenson@gmail.com',
  availableForHire: true,
  resumeUrl: '#',
  bio: [
    'Every successful business starts with an idea. The challenge is turning that idea into a digital product that solves real problems and delivers value — that is where I come in.',
    'I am a Front-End Web Developer and Software Engineer who transforms ideas into modern, scalable, and user-friendly software solutions. Technology should do more than function: it should improve everyday experiences and help businesses grow with confidence.',
    'Whether building a new product from scratch or elevating an existing platform, I focus on creating reliable, intuitive software built to make a lasting impact.',
  ],
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/Bensonisaiah',
      icon: 'mdi:github',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/isaiah-benson-310626324',
      icon: 'mdi:linkedin',
    },
    {
      name: 'Twitter / X',
      url: 'https://x.com/IsaiahBens71855',
      icon: 'mdi:twitter',
    },
    {
      name: 'Email',
      url: 'mailto:isaiahobenson@gmail.com',
      icon: 'mdi:email-outline',
    },
  ],
  stats: [
    { label: 'Years Experience', value: `${getYearsOfExperience()}+` },
    { label: 'Projects Completed', value: `${totalProjects}+` },
    { label: 'Core Technologies', value: `${totalSkills}+` },
    { label: 'Client Satisfaction', value: '100%' },
  ],
};
