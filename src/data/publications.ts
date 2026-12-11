import { Publication, Publisher, PublicationType } from '../types/Publication';

// The Publications page shows these in EXACTLY this order (newest first).
// Years are intentionally not displayed on the page; `date`/`year` are kept as data only.
// `venue` and `authors` are what the card displays under each title.
export const publications: Publication[] = [
  {
    title: 'Guardrailing in Context: How Agentic Behavior with Policy Design Protects Users in Context',
    authors: ['Roya Pakzad', 'Daniel Nissani', 'Lauren B. Mushro', 'Claudia Flores-Saviaga', 'Tanas Kazlas'],
    summary: ['Study showing that prompt-based guardrails with context-specific policies outperform generic safety policies across humanitarian, financial, and social engineering contexts.'],
    venue: 'NeurIPS Trustworthy AI for Good (AI4Good) Workshop',
    year: 2026,
    date: '2026-12-01',
    publisher: Publisher.NeurIPSWorkshop,
    type: PublicationType.WorkshopPaper,
    link: {
      url: 'https://neurips.cc/virtual/2026/165339',
      caption: 'Read paper',
    },
  },

  {
    title: 'Co-Designing Collaborative Generative AI Tools for Freelancers',
    authors: ['Kashif Imteyaz', 'Michael Muller', 'Claudia Flores-Saviaga', 'Saiph Savage'],
    summary: ['Imteyaz, Kashif, et al. "Co-designing collaborative generative AI tools for freelancers." Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems. 2026.'],
    venue: 'ACM CHI Conference on Human Factors in Computing Systems',
    year: 2026,
    date: '2026-04-01',
    publisher: Publisher.CHI,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://dl.acm.org/doi/pdf/10.1145/3772318.3790280',
      caption: 'Read paper',
    },
    doi: '10.1145/3772318.3790280',
  },

  {
    title: 'The Impact of Generative AI Coding Assistants on Developers Who Are Visually Impaired',
    authors: ['Claudia Flores-Saviaga', 'Benjamin V. Hanrahan', 'Kashif Imteyaz', 'Steven Clarke', 'Saiph Savage'],
    summary: ['Flores-Saviaga, Claudia, et al. "The impact of generative AI coding assistants on developers who are visually impaired." Proceedings of the 2025 CHI Conference on Human Factors in Computing Systems. 2025.'],
    venue: 'ACM CHI Conference on Human Factors in Computing Systems',
    year: 2025,
    date: '2025-04-01',
    publisher: Publisher.CHI,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://dl.acm.org/doi/pdf/10.1145/3706598.3714008',
      caption: 'Read paper',
    },
    doi: '10.1145/3706598.3714008',
    tags: [
      { name: 'Human-Centered AI' },
      { name: 'Accessibility' },
      { name: 'AI Tools' },
    ],
  },

  {
    title: 'Burden of Proof: Lessons Learned for Regulators from the Oversight Board’s Implementation Work',
    authors: ['Naomi Shiffman', 'Carly Miller', 'Manuel Parra Yagnam', 'Claudia Flores-Saviaga'],
    summary: ['Examines how the Oversight Board tracks and independently verifies Meta’s implementation of its nonbinding recommendations, and the lessons this offers platform regulators.'],
    venue: 'Journal of Online Trust and Safety',
    year: 2024,
    date: '2024-02-01',
    publisher: Publisher.JOTS,
    type: PublicationType.JournalArticle,
    link: {
      url: 'https://tsjournal.org/index.php/jots/article/view/168',
      caption: 'Read paper',
    },
    doi: '10.54501/jots.v2i2.168',
  },

  {
    title: 'Generative Artificial Intelligence and Elections',
    authors: ['Claudia Flores-Saviaga', 'Saiph Savage'],
    venue: 'Center for Media Engagement, The University of Texas at Austin',
    year: 2024,
    date: '2024-01-01',
    publisher: Publisher.CME,
    type: PublicationType.Report,
    link: {
      url: 'https://mediaengagement.org/research/generative-artificial-intelligence-and-elections',
      caption: 'Read report',
    },
  },

  {
    title: 'GigSense: An LLM-Infused Tool for Workers’ Collective Intelligence',
    authors: ['Kashif Imteyaz', 'Claudia Flores-Saviaga', 'Saiph Savage'],
    summary: ['Imteyaz, K. et al. 2024. GigSense: An LLM-Infused Tool for Workers’ Collective Intelligence. Avances en Interacción Humano-Computadora. 9, 1 (Nov. 2024), 135–145. DOI:https://doi.org/10.47756/aihc.y9i1.159.'],
    venue: 'Avances en Interacción Humano-Computadora',
    year: 2024,
    date: '2024-11-01',
    publisher: Publisher.AvancesHCI,
    type: PublicationType.JournalArticle,
    link: {
      url: 'https://revistaaihc.mx/index.php/aihc/article/view/159',
      caption: 'Read paper',
    },
    doi: '10.47756/aihc.y9i1.159',
    tags: [
      { name: 'Human-Centered AI' },
      { name: 'Crowdsourcing' },
      { name: 'LLMs' },
      { name: 'Future of Work' },
    ],
  },

  {
    title: 'Human Computation, Equitable, and Innovative Future of Work AI Tools',
    authors: ['Kashif Imteyaz', 'Claudia Flores-Saviaga', 'Saiph Savage'],
    summary: ['Research on building equitable AI tools for the future of work using human computation.'],
    venue: 'AAAI Conference on Human Computation and Crowdsourcing (HCOMP)',
    year: 2024,
    date: '2024-10-01',
    publisher: Publisher.HCOMP,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://ojs.aaai.org/index.php/HCOMP/issue/view/604',
      caption: 'Read paper',
    },
    tags: [
      { name: 'Human Computation' },
      { name: 'Future of Work' },
      { name: 'AI Tools' },
    ],
  },

  // Not in the Nov 28 guidelines list; kept at the user's request, placed by date.
  {
    title: 'Web Science 2024: Conference Chairs\' Welcome Message',
    authors: ['Steffen Staab', 'Luca Maria Aiello', 'Yelena Mejova', 'Oshani Seneviratne', 'Christian Sindermann', 'Claudia Flores-Saviaga'],
    summary: ['Welcome message from the conference chairs of Web Science 2024.'],
    venue: 'ACM Web Science Conference',
    year: 2024,
    date: '2024-05-01',
    publisher: Publisher.WebSci,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://dl.acm.org/doi/proceedings/10.1145/3614419',
      caption: 'Read message',
    },
    tags: [
      { name: 'Web Science' },
    ],
  },

  {
    title: 'Inclusive Portraits: Race-Aware Human-in-the-Loop Technology',
    authors: ['Claudia Flores-Saviaga', 'Christopher Curtis', 'Saiph Savage'],
    summary: ['Flores-Saviaga, Claudia, Christopher Curtis, and Saiph Savage. "Inclusive portraits: Race-aware human-in-the-loop technology." Proceedings of the 3rd ACM Conference on Equity and Access in Algorithms, Mechanisms, and Optimization. 2023.'],
    venue: 'ACM Conference on Equity and Access in Algorithms, Mechanisms, and Optimization (EAAMO)',
    year: 2023,
    date: '2023-10-30',
    publisher: Publisher.EAAMO,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://dl.acm.org/doi/pdf/10.1145/3617694.3623235',
      caption: 'Read paper',
    },
    doi: '10.1145/3617694.3623235',
  },

  {
    title: 'Datavoidant: An AI System for Addressing Political Data Voids on Social Media',
    authors: ['Claudia Flores-Saviaga', 'Shangbin Feng', 'Saiph Savage'],
    summary: ['Flores-Saviaga, Claudia, Shangbin Feng, and Saiph Savage. "Datavoidant: An ai system for addressing political data voids on social media." Proceedings of the ACM on human-computer interaction 6.CSCW2 (2022): 1-29.'],
    venue: 'Proceedings of the ACM on Human-Computer Interaction (CSCW)',
    year: 2022,
    date: '2022-11-01',
    publisher: Publisher.CSCW,
    type: PublicationType.JournalArticle,
    link: {
      url: 'https://dl.acm.org/doi/pdf/10.1145/3555616',
      caption: 'Read paper',
    },
    doi: '10.1145/3555616',
  },

  {
    title: 'The Global Care Ecosystems of 3D Printed Assistive Devices',
    authors: ['Saiph Savage', 'Claudia Flores-Saviaga', 'Rachel Rodney', 'Liliana Savage', 'Jon I. Schull', 'Jennifer Mankoff'],
    summary: ['Study examining the global ecosystems of care around 3D printed assistive devices.'],
    venue: 'ACM Transactions on Accessible Computing (TACCESS)',
    year: 2022,
    date: '2022-12-01',
    publisher: Publisher.TACCESS,
    type: PublicationType.JournalArticle,
    link: {
      url: 'https://dl.acm.org/doi/10.1145/3549557',
      caption: 'Read paper',
    },
    doi: '10.1145/3549557',
    tags: [
      { name: 'Accessibility' },
      { name: 'Crowdsourcing' },
      { name: '3D Printing' },
      { name: 'Social Computing' },
    ],
  },

  // Not in the Nov 28 guidelines list; kept at the user's request, placed by date.
  {
    title: 'Understanding the Complementary Nature of Paid and Volunteer Crowds for Content Creation',
    authors: ['Claudia Flores-Saviaga', 'Ricardo Granados', 'Liliana Savage', 'Lizbeth Escobedo', 'Saiph Savage'],
    summary: ['Research exploring how paid and volunteer crowds complement each other in content creation tasks.'],
    venue: 'Avances en Interacción Humano-Computadora',
    year: 2020,
    date: '2020-11-01',
    publisher: Publisher.AvancesHCI,
    type: PublicationType.JournalArticle,
    link: {
      url: 'https://par.nsf.gov/biblio/10276464',
      caption: 'Read paper',
    },
    tags: [
      { name: 'Crowdsourcing' },
      { name: 'Content Creation' },
      { name: 'Volunteers' },
    ],
  },

  {
    // Shortened display title (full published title: "Fighting Disaster Misinformation in Latin America:
    // The #19S Mexican Earthquake Case Study").
    title: 'The #19S Mexican Earthquake Case Study',
    authors: ['Claudia Flores-Saviaga', 'Saiph Savage'],
    summary: ['Case study of how people used social media to verify news after the 2017 Mexico earthquake, with design recommendations for technologies that support information verification during crises.'],
    venue: 'Personal and Ubiquitous Computing',
    year: 2020,
    date: '2020-06-24',
    publisher: Publisher.PUC,
    type: PublicationType.JournalArticle,
    link: {
      url: 'https://doi.org/10.1007/s00779-020-01411-5',
      caption: 'Read paper',
    },
    doi: '10.1007/s00779-020-01411-5',
  },

  {
    title: 'The Challenges of Crowd Workers in Rural and Urban America',
    authors: ['Claudia Flores-Saviaga', 'Yuwen Li', 'Benjamin V. Hanrahan', 'Jeffrey P. Bigham', 'Saiph Savage'],
    summary: ['Research examining the unique challenges faced by crowd workers in rural and urban settings.'],
    venue: 'AAAI Conference on Human Computation and Crowdsourcing (HCOMP)',
    year: 2020,
    date: '2020-10-01',
    publisher: Publisher.HCOMP,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://ojs.aaai.org/index.php/HCOMP/article/view/7464',
      caption: 'Read paper',
    },
    tags: [
      { name: 'Crowdsourcing' },
      { name: 'Social Computing' },
      { name: 'Labor' },
      { name: 'Rural Computing' },
    ],
  },

  {
    title: 'Civic Technologies: Research, Practice and Open Challenges',
    authors: ['Pablo Aragón', 'Adriana Alvarado Garcia', 'Christopher A. Le Dantec', 'Claudia Flores-Saviaga', 'Jorge Saldivar'],
    summary: ['Workshop paper exploring research, practice, and open challenges in civic technology.'],
    venue: 'ACM CSCW Companion',
    year: 2020,
    date: '2020-10-01',
    publisher: Publisher.CSCW,
    type: PublicationType.WorkshopPaper,
    link: {
      url: 'https://dl.acm.org/doi/10.1145/3406865.3418594',
      caption: 'Read paper',
    },
    doi: '10.1145/3406865.3418594',
    tags: [
      { name: 'Civic Technology' },
      { name: 'Social Computing' },
    ],
  },

  {
    title: 'Audience and Streamer Participation at Scale on Twitch',
    authors: ['Claudia Flores-Saviaga', 'Jessica Hammer', 'Juan Pablo Flores', 'Joseph Seering', 'Stuart Reeves', 'Saiph Savage'],
    summary: ['Study examining participation patterns between audiences and streamers on the Twitch platform.'],
    venue: 'ACM Conference on Hypertext and Social Media',
    year: 2019,
    date: '2019-09-01',
    publisher: Publisher.Hypertext,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://dl.acm.org/doi/10.1145/3342220.3344931',
      caption: 'Read paper',
    },
    doi: '10.1145/3342220.3344931',
    tags: [
      { name: 'Social Computing' },
      { name: 'Live Streaming' },
      { name: 'Online Communities' },
    ],
  },

  {
    title: 'Understanding Collective Action in a Political Trolling Community',
    authors: ['Claudia Flores-Saviaga', 'Brian C. Keegan', 'Saiph Savage'],
    summary: ['Longitudinal analysis of more than 16 million Reddit comments examining how a political community mobilized participation and built a shared identity.'],
    venue: 'AAAI International Conference on Web and Social Media (ICWSM)',
    year: 2018,
    date: '2018-06-15',
    publisher: Publisher.ICWSM,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://ojs.aaai.org/index.php/ICWSM/article/view/15024',
      caption: 'Read paper',
    },
  },

  {
    title: 'ExperTwin: An Alter Ego in Cyberspace for Knowledge Workers',
    authors: ['Carlos Toxtli', 'Claudia Flores-Saviaga', 'et al.'],
    summary: ['System creating digital alter egos for knowledge workers to assist with online tasks.'],
    venue: 'IEEE iThings / GreenCom / CPSCom / SmartData',
    year: 2018,
    date: '2018-07-01',
    publisher: Publisher.IEEE,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://ieeexplore.ieee.org/document/8726816',
      caption: 'Read paper',
    },
    tags: [
      { name: 'Human-Centered AI' },
      { name: 'Knowledge Work' },
      { name: 'Crowdsourcing' },
    ],
  },

  {
    title: 'Understanding Interface Design and Mobile Money Perceptions in Latin America',
    authors: ['Chun-Wei Chiang', 'Caroline Anderson', 'Claudia Flores-Saviaga', 'et al.'],
    summary: ['Research examining interface design and perceptions of mobile money systems in Latin America.'],
    venue: 'Latin American Conference on Human-Computer Interaction (CLIHC)',
    year: 2017,
    date: '2017-11-01',
    publisher: Publisher.CLIHC,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://dl.acm.org/doi/10.1145/3151470.3151476',
      caption: 'Read paper',
    },
    doi: '10.1145/3151470.3151476',
    tags: [
      { name: 'HCI' },
      { name: 'Mobile Money' },
      { name: 'Latin America' },
    ],
  },

  {
    title: 'LeadWise: Using Online Bots to Recruit and Guide Expert Volunteers',
    authors: ['Claudia Flores-Saviaga', 'Saiph Savage', 'Dario Taraborelli'],
    summary: ['System using bots to recruit and coordinate expert volunteers for online tasks.'],
    venue: 'ACM CSCW Companion',
    year: 2016,
    date: '2016-02-01',
    publisher: Publisher.CSCW,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://dl.acm.org/doi/10.1145/2818048.2835203',
      caption: 'Read paper',
    },
    doi: '10.1145/2818048.2835203',
    tags: [
      { name: 'Human-Centered AI' },
      { name: 'Bots' },
      { name: 'Crowdsourcing' },
      { name: 'Volunteers' },
    ],
  },

  {
    title: 'Bring on Board New Enthusiasts! A Case Study of Impact of Wikipedia Art+Feminism Edit-a-thon Events on Newcomers',
    authors: ['Rosta Farzan', 'Saiph Savage', 'Claudia Flores-Saviaga'],
    summary: ['Case study examining how Wikipedia Art+Feminism edit-a-thon events impact newcomer participation.'],
    venue: 'International Conference on Social Informatics (SocInfo)',
    year: 2016,
    date: '2016-11-01',
    publisher: Publisher.SocInfo,
    type: PublicationType.ConferencePaper,
    link: {
      url: 'https://link.springer.com/chapter/10.1007/978-3-319-47880-7_2',
      caption: 'Read paper',
    },
    doi: '10.1007/978-3-319-47880-7_2',
    tags: [
      { name: 'Social Computing' },
      { name: 'Crowdsourcing' },
      { name: 'Online Communities' },
      { name: 'Gender Equity' },
    ],
  },

  {
    title: 'BotViz: Data Visualizations for Collaborations Between Online Bots and Volunteers',
    authors: ['Carlos Toxtli', 'Claudia Flores-Saviaga', 'et al.'],
    summary: ['Visualization tool for understanding bot-volunteer collaborations on crowdsourcing platforms.'],
    venue: 'ACM CSCW Companion',
    year: 2016,
    date: '2016-02-01',
    publisher: Publisher.CSCW,
    type: PublicationType.Demo,
    link: {
      url: 'https://dl.acm.org/doi/10.1145/2818052.2874338',
      caption: 'Read paper',
    },
    doi: '10.1145/2818052.2874338',
    tags: [
      { name: 'Data Visualization' },
      { name: 'Bots' },
      { name: 'Crowdsourcing' },
    ],
  },

  {
    title: 'Daemo: A Self-Governed Crowdsourcing Marketplace',
    authors: ['Stanford Research Collective', 'Saiph Savage', 'Claudia Flores-Saviaga', 'Michael S. Bernstein'],
    summary: ['Self-governed crowdsourcing platform where workers participate in governance and policy decisions.'],
    venue: 'ACM UIST Adjunct Proceedings',
    year: 2015,
    date: '2015-11-01',
    publisher: Publisher.UIST,
    type: PublicationType.Demo,
    link: {
      url: 'https://dl.acm.org/doi/10.1145/2815585.2815739',
      caption: 'Read paper',
    },
    doi: '10.1145/2815585.2815739',
    tags: [
      { name: 'Crowdsourcing' },
      { name: 'Future of Work' },
      { name: 'Worker Rights' },
    ],
  },
];
