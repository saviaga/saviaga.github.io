type Slug = 'home' | 'about' | 'projects' | 'publications' | 'contact' | 'ai-evaluation' | 'clawbotcito';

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
  routes.contact,
];

export const FOOTER_NAV: Route[] = [];
