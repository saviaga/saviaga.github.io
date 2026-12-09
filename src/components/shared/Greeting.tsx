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
      intersection of LLM evaluation, model behavior, AI safety, and AI and platform governance. In
      my research, I use methods from Human-Computer Interaction, such as human evaluation and
      working with domain experts, to study how language models and agentic guardrails behave in
      practice across multilingual and high-stakes contexts. As AI Development Lead at Meta’s
      Oversight Board, I drive the Board’s AI strategy and build frameworks to evaluate LLMs and
      LLM-based tools. I analyze online platforms and influence operations across social media
      using computational social science and open-source investigation methods. My reports inform
      my advice to Board panels on the practicality and implementation of policy recommendations
      across Facebook, Instagram, and Threads, and I assess how Meta implements the Board’s
      recommendations. Previously, I was a Data Scientist at Twitter Cortex and a Meta Research
      Fellow. You can
      explore my research publications {publicationsLinkElement}.
    </p>
  );
};

export default Greeting;
