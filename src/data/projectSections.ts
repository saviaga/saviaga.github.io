export type ProjectCategory = 'Applications and Tools' | 'LLM Alignment and Agents' | 'Learning and Foundations';

export const ALL_CATEGORY = 'All';

export type ProjectItem = {
  title: string;
  description: string;
  category: ProjectCategory;
  gitHubUrl?: string;
  demoUrl?: string;
  thumbnail?: string;
  tags?: string[];
  details?: string[];
};

export type CategoryTab = {
  label: string;
  category: typeof ALL_CATEGORY | ProjectCategory;
};

export const categoryTabs: CategoryTab[] = [
  { label: 'All', category: ALL_CATEGORY },
  { label: 'Apps & Tools', category: 'Applications and Tools' },
  { label: 'LLM & Agents', category: 'LLM Alignment and Agents' },
  { label: 'Learning', category: 'Learning and Foundations' },
];

export const projects: ProjectItem[] = [
  // === Applications and Tools ===
  {
    title: 'Elucify',
    category: 'Applications and Tools',
    description: 'AI-powered tool that transforms academic papers into interactive dashboards with structured insights.',
    gitHubUrl: 'https://github.com/saviaga/Elucify',
    thumbnail: '/projects/elucify.png',
    tags: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL', 'Drizzle ORM'],
    details: [
      'Upload PDFs or paste arXiv links to receive structured paper breakdowns.',
      'Nine analysis modules including summaries, glossaries, and knowledge gaps.',
      'Supports multiple AI providers: OpenAI, Anthropic, Gemini, and DeepSeek.',
    ],
  },
  {
    title: 'TwitterScrapper',
    category: 'Applications and Tools',
    description: 'Data collection tool for gathering and analyzing Twitter data.',
    gitHubUrl: 'https://github.com/saviaga/TwitterScrapper',
    tags: ['Python', 'Selenium', 'Tweepy'],
    details: [
      'Collects tweets and metadata for research analysis.',
      'Supports filtering by keywords, users, and time ranges.',
    ],
  },
  {
    title: 'SimpleTwitterBot',
    category: 'Applications and Tools',
    description: 'Lightweight bot for automating Twitter interactions.',
    gitHubUrl: 'https://github.com/saviaga/SimpleTwitterBot',
    tags: ['Python', 'Twitter API'],
    details: [
      'Automates common Twitter interactions for research purposes.',
      'Configurable rules for targeted engagement.',
    ],
  },

  // === LLM Alignment and Agents ===
  {
    title: 'Clawbotcito',
    category: 'LLM Alignment and Agents',
    description: 'Blog and experiments around OpenClaw agent work.',
    gitHubUrl: 'https://github.com/saviaga/Clawbotcito',
    thumbnail: '/projects/clawbotcito.png',
    tags: ['OpenClaw', 'HTML', 'CSS', 'Shell'],
    details: [
      'Exploration of agent architectures and behavior patterns.',
      'Documenting experiments with OpenClaw framework.',
    ],
  },
  {
    title: 'Wiki-RAG-Chat',
    category: 'LLM Alignment and Agents',
    description: 'Intelligent chat interface powered by Wikipedia and Llama-2 using retrieval-augmented generation.',
    gitHubUrl: 'https://github.com/saviaga/Wiki-RAG-Chat',
    tags: ['Python', 'FastAPI', 'Llama-2', 'LangChain'],
    details: [
      'Retrieval-augmented generation pipeline over Wikipedia content.',
      'Conversational interface grounded in retrieved documents.',
      'Built with Llama-2 for open-source LLM experimentation.',
    ],
  },
  {
    title: 'Wiki-RAG-Cache',
    category: 'LLM Alignment and Agents',
    description: 'Caching layer for retrieval-augmented generation over Wikipedia content.',
    gitHubUrl: 'https://github.com/saviaga/Wiki-RAG-Cache',
    tags: ['Python', 'FastAPI', 'Llama-2', 'LangChain'],
    details: [
      'Optimizes RAG pipelines with intelligent caching strategies.',
      'Reduces latency and API costs for repeated queries.',
    ],
  },

  // === Learning and Foundations ===
  {
    title: 'RAG Fundamentals',
    category: 'Learning and Foundations',
    description: 'Structured exploration of retrieval-augmented generation patterns and techniques.',
    gitHubUrl: 'https://github.com/saviaga/rag-fundamentals',
    tags: ['Python'],
    details: [
      'Hands-on notebooks covering core RAG concepts.',
      'Embedding strategies, retrieval methods, and evaluation.',
    ],
  },
  {
    title: 'LangChain',
    category: 'Learning and Foundations',
    description: 'Hands-on experiments with the LangChain framework for LLM application development.',
    gitHubUrl: 'https://github.com/saviaga/LangChain',
    tags: ['Jupyter Notebook', 'LangChain', 'GPT'],
    details: [
      'Chain composition, agents, and tool integration patterns.',
      'Practical examples for building LLM-powered applications.',
    ],
  },
  {
    title: 'XCS224N-A5',
    category: 'Learning and Foundations',
    description: 'Stanford XCS224N NLP course assignment work.',
    gitHubUrl: 'https://github.com/saviaga/XCS224N-A5',
    tags: ['Python', 'PyTorch', 'LaTeX', 'Jupyter Notebook'],
    details: [
      'Implementations covering attention, transformers, and pretraining.',
    ],
  },
  {
    title: 'ML Specialization',
    category: 'Learning and Foundations',
    description: 'Coursework and exercises from machine learning specialization.',
    gitHubUrl: 'https://github.com/saviaga/MLSpecialization',
    tags: ['Python', 'Jupyter Notebook'],
    details: [
      'Covers supervised learning, unsupervised learning, and recommender systems.',
    ],
  },
  {
    title: 'Coding Problems',
    category: 'Learning and Foundations',
    description: 'Solutions to algorithmic and data structure challenges.',
    gitHubUrl: 'https://github.com/saviaga/CodingProblems',
    tags: ['Python'],
    details: [
      'Curated solutions to problems from LeetCode and other platforms.',
    ],
  },
];
