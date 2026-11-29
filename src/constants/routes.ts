type Slug = 'home' | 'about' | 'projects' | 'publications' | 'contact' | 'ai-evaluation' | 'clawbotcito';

export type Route = {
  path: string;
  name: string;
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
  // Creative AI writing experiment: kept out of the main (professional) nav, linked from the footer.
  clawbotcito: {
    path: 'https://saviaga.com/Clawbotcito',
    name: '🦞 Clawbotcito',
  },
};

export const TOP_NAV: Route[] = [
  routes.about,
  routes.publications,
  routes['ai-evaluation'],
  routes.contact,
];

export const FOOTER_NAV: Route[] = [
  routes.clawbotcito,
];
