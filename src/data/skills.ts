export type SkillCategory = 'All' | 'Frameworks' | 'Languages & Styling';

export interface SkillItem {
  id: number;
  name: string;
  experience: string;
  category: Exclude<SkillCategory, 'All'>;
}

// Update skill names or years of experience here as needed.
export const SKILLS: SkillItem[] = [
  {
    id: 1,
    name: 'React',
    experience: '3+ Years Experience',
    category: 'Frameworks',
  },
  {
    id: 2,
    name: 'Next.js',
    experience: '2+ Years Experience',
    category: 'Frameworks',
  },
  {
    id: 3,
    name: 'TypeScript',
    experience: '2+ Years Experience',
    category: 'Languages & Styling',
  },
  {
    id: 4,
    name: 'JavaScript',
    experience: '3+ Years Experience',
    category: 'Languages & Styling',
  },
  {
    id: 5,
    name: 'Tailwind CSS',
    experience: '2+ Years Experience',
    category: 'Languages & Styling',
  },
  {
    id: 6,
    name: 'HTML5',
    experience: '3+ Years Experience',
    category: 'Languages & Styling',
  },
  {
    id: 7,
    name: 'CSS3',
    experience: '3+ Years Experience',
    category: 'Languages & Styling',
  },
  {
    id: 8,
    name: 'Bootstrap',
    experience: '2+ Years Experience',
    category: 'Frameworks',
  },
  {
    id: 9,
    name: 'React Bootstrap',
    experience: '2+ Years Experience',
    category: 'Frameworks',
  },
];
