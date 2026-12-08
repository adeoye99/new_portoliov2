import profilePhoto from '../starter-code/assets/images/sulaimon.jpg';
import resumePdf from '../starter-code/assets/images/resume2.pdf';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'twitter';
  label: string;
  href: string;
}

export const PROFILE = {
  fullName: 'Adeoye Sulaimon Kolawole',
  shortName: 'Adeoye Sulaimon',
  monogram: 'adeoye.',
  role: 'Front-End Developer',
  currentCompany: 'Providus Bank',
  location: 'Lagos, Nigeria',
  availability: 'Front-End Developer @ Providus Bank',
  headlineIntro: 'Nice to meet you!',
  tagline:
    "Based in Lagos, I'm a front-end developer currently building fintech experiences at Providus Bank — passionate about accessible web apps that users love.",
  aboutSummary:
    'I craft clean, accessible web applications with React, Next.js, and TypeScript across fintech and e-commerce. Currently at Providus Bank working on products like ProviPay, and previously contributed to Internopay (fintech) and Taooja (e-commerce).',
  profileImage: profilePhoto,
  resumeUrl: resumePdf,
  resumeFileName: 'Adeoye_Sulaimon_Resume.pdf',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://www.github.com/adeoye99',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kolawole-adeoye-0761981b2',
  },
  {
    id: 'twitter',
    label: 'X (Twitter)',
    href: 'https://twitter.com/SulaimonAdeoye5',
  },
];
