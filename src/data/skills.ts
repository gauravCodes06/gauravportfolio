import type { SkillCategory } from '../types/portfolio';

/**
 * Editable candidate skills configuration.
 * Organized by domain without artificial percentage bars.
 * Verify and trim or expand this list in src/data/skills.ts as needed.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages used for algorithms, backend logic, and application development.',
    iconName: 'code',
    skills: [
      { name: 'Java' },
      { name: 'Python' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'JavaScript' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Modern UI engineering focused on responsiveness, clarity, and accessibility.',
    iconName: 'layout',
    skills: [
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'React.js' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'backend-db',
    title: 'Backend & Database',
    description: 'Data persistence, cloud services, and API design fundamentals.',
    iconName: 'database',
    skills: [
      { name: 'Firebase' },
      { name: 'SQL' },
      { name: 'REST APIs' },
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    description: 'Applied AI exploration, retrieval-augmented generation, and data presentation.',
    iconName: 'brain',
    skills: [
      { name: 'Artificial Intelligence' },
      { name: 'Machine Learning' },
      { name: 'RAG Concepts' },
      { name: 'Data Visualization' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Daily development environments, version control, and design workflows.',
    iconName: 'wrench',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Android Studio' },
      { name: 'VS Code' },
      { name: 'Figma' },
    ],
  },
];
