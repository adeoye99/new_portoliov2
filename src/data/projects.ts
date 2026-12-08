import MoviePic from '../starter-code/assets/images/movieimage.jpeg';
import MarsPic from '../starter-code/assets/images/marsrover.jpeg';
import EcommercePic from '../starter-code/assets/images/shoppingimages.jpeg';

export interface ProjectItem {
  id: number;
  title: string;
  subtitle?: string;
  description: string;
  image?: string;
  tags: string[];
  featured?: boolean;
  codeUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 0,
    title: 'ProviPay',
    subtitle: 'Providus Bank · Flagship Fintech Project',
    description:
      'One of my biggest production projects — a digital payment experience built at Providus Bank, focused on clean transaction flows, reliability, and intuitive user interfaces.',
    tags: ['React', 'TypeScript', 'Fintech', 'Payments UI'],
    featured: true,
    liveUrl: 'https://ibank.providusbank.com/provipay#/',
  },
  {
    id: 1,
    title: 'Movie Streaming App',
    description:
      'A responsive movie discovery and streaming interface featuring curated titles and sleek media browsing.',
    image: MoviePic,
    tags: ['React', 'JavaScript', 'HTML', 'CSS'],
    codeUrl: 'https://github.com/adeoye99/Basutu',
    liveUrl: 'https://movie-streaming-app-f4013.web.app/',
  },
  {
    id: 2,
    title: 'Mars Rover (Spacestargram)',
    description:
      'Space imagery explorer powered by the NASA API allowing users to browse Mars Rover photography.',
    image: MarsPic,
    tags: ['React', 'NASA API', 'HTML', 'CSS'],
    codeUrl: 'https://github.com/adeoye99/Spacestargram',
    liveUrl: 'https://spacestargram.web.app/',
  },
  {
    id: 3,
    title: 'E-Commerce Platform',
    description:
      'Full storefront experience with product browsing, cart state, and Firebase-backed deployment.',
    image: EcommercePic,
    tags: ['React', 'Firebase', 'HTML', 'CSS'],
    codeUrl: 'https://github.com/adeoye99/Ecommerce-app',
    liveUrl: 'https://clone-20f23.web.app/',
  },
];
