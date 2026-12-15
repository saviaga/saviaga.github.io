type Slug = 'home' | 'about' | 'projects' | 'publications' | 'safety-evals-atlas' | 'contact' | 'ai-evaluation' | 'clawbotcito';

export type Route = {
  path: string;
  name: string;
  // When set, the top menu shows this item as a dropdown of these links.
  children?: Route[];
};

type Routes = Record<Slug, Route>;

export const routes: Routes = {
  home: {
    path: '/',
    name: 'Home',
  },
  about: {
    path: '/about',
    name: 'About',
  },
  projects: {
    path: '/projects',
    name: 'Projects',
  },
  publications: {
    path: '/publications',
    name: 'Publications',
  },
  'safety-evals-atlas': {
    path: '/safety-evals-atlas',
    name: 'Safety Evals Atlas',
  },
  contact: {
    path: '/contact',
    name: 'Contact',
  },
  'ai-evaluation': {
    path: 'https://saviaga.github.io/ai-evaluation-blog',
    name: 'AI Evaluation Blog',
  },
  // Creative AI writing experiment.
  clawbotcito: {
    path: 'https://saviaga.com/Clawbotcito',
    name: '🦞 Clawbotcito',
  },
};

export const TOP_NAV: Route[] = [
  routes.about,
  routes.publications,
  routes['safety-evals-atlas'],
  routes.contact,
];

export const FOOTER_NAV: Route[] = [];
