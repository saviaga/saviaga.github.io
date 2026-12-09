import React from 'react';
import HyperLink from './HyperLink';
import type { Link } from '../../types/Link';
import { routes } from '../../constants/routes';

const Greeting = (): React.ReactElement => {
  const projectsLink: Link = {
    url: `${routes.projects.path}/`,
  };

  const publicationsLink: Link = {
    url: `${routes.publications.path}/`,
  };

  const projectsLinkElement = (
    <span className="inline-block">
      <HyperLink link={projectsLink} className="underline underline-offset-2">projects</HyperLink>
    </span>
  );

  const publicationsLinkElement = (
    <span className="inline-block">
      <HyperLink link={publicationsLink} className="underline underline-offset-2">here</HyperLink>
    </span>
  );

  return (
    <p className="font-light">
      Hi, I’m Claudia, a Computer Science PhD and Human-Centered AI researcher working at the
      intersection of LLM evaluation, model behavior, AI safety, and real-world governance. In my
      research, I apply methods from Human-Computer Interaction and computational social science to
      study how language models and agentic guardrails operate in practice across multilingual and
      high-stakes contexts. As AI Development Lead at Meta’s Oversight Board, I own data and AI
      strategy, establish evaluation frameworks for AI tools, and advise Board panels on the
      practicality and implementation of policy recommendations across Facebook, Instagram, and
      Threads. Previously, I was a Data Scientist at Twitter Cortex and a Meta Research Fellow. You can
      explore my research publications {publicationsLinkElement}.
    </p>
  );
};

export default Greeting;
