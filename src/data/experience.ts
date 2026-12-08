export interface ExperienceProjectLink {
  name: string;
  description: string;
  url: string;
  badge?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  industry: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  projects?: ExperienceProjectLink[];
}

// Update dates, titles, or bullet points here anytime.
export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'providus-bank',
    period: 'Current',
    role: 'Front-End Developer',
    organization: 'Providus Bank',
    industry: 'Banking & Fintech',
    current: true,
    summary:
      'Building and maintaining modern digital banking and payment experiences, including work on ProviPay — one of my largest production projects.',
    highlights: [
      'Developing responsive, high-trust payment and banking interfaces for ProviPay.',
      'Collaborating with product and engineering teams to deliver accessible, reliable front-end workflows.',
    ],
    projects: [
      {
        name: 'ProviPay',
        badge: 'Key Project',
        description:
          'Digital payment and collections web platform at Providus Bank.',
        url: 'https://ibank.providusbank.com/provipay#/',
      },
    ],
  },
  {
    id: 'internopay',
    period: 'Previous',
    role: 'Front-End Developer',
    organization: 'Internopay',
    industry: 'Fintech',
    summary:
      'Contributed to front-end development for a fintech payments platform, building intuitive user journeys for financial transactions.',
    highlights: [
      'Built reusable React and TypeScript UI components for payment flows and account dashboards.',
      'Focused on clarity, input validation, and responsive layouts across desktop and mobile devices.',
    ],
  },
  {
    id: 'taooja',
    period: 'Previous',
    role: 'Front-End Developer',
    organization: 'Taooja',
    industry: 'E-Commerce',
    summary:
      'Worked with an e-commerce platform to craft fast, user-friendly shopping and storefront interfaces.',
    highlights: [
      'Implemented product discovery, cart, and responsive storefront components.',
      'Optimized front-end UI consistency and mobile usability for everyday shoppers.',
    ],
  },
];
