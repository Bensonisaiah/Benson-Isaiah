import type { NavLink } from '../types';
import { getYearsOfExperience } from './experience';
import { seriousProjects } from './projects';
import { skillCategories } from './skills';

const totalSkills = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about', icon: 'mdi:account-outline' },
  { label: 'Skills', href: '#skills', badge: String(totalSkills), icon: 'mdi:code-tags' },
  { label: 'Projects', href: '#projects', badge: String(seriousProjects.length), icon: 'mdi:folder-multiple-outline' },
  { label: 'Experience', href: '#experience', badge: `${getYearsOfExperience()}y+`, icon: 'mdi:briefcase-outline' },
  { label: 'Contact', href: '#contact', icon: 'mdi:email-outline' },
];
