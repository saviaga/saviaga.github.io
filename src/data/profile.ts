import { Profile } from '../types/Profile';
import { socialLinks } from './socialLinks';

export const profile: Profile = {
  firstName: 'Claudia',
  lastName: 'Flores-Saviaga, PhD',
  position: 'LLM Evaluation, Model Behavior & AI Safety | Human-Centered AI | AI Development Lead @ Meta’s Oversight Board',
  summary: [
    'Researching how large language models and agentic systems behave under real-world social, multilingual, and policy constraints',
    'Leading data and AI strategy, AI tool evaluation frameworks, and technical policy advisory at Meta’s Oversight Board',
    'Publishing empirical AI safety and human-centered AI research at CHI, CSCW, HCOMP, EAAMO, and NeurIPS 2026',
  ],
  avatar: {
    srcPath: 'profile/claudia-profile.jpg',
    caption: 'Claudia Flores-Saviaga',
  },
  tags: [
    { name: 'LLM Evaluation & AI Safety' },
    { name: 'Model Behavior & Alignment' },
    { name: 'Human-Centered AI' },
  ],
  socialLinks,
};
