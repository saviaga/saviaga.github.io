export type SafetyEvalsAtlasCardBlock = {
  label: string;
  text: string;
};

export type SafetyEvalsAtlasTopic = {
  name: string;
  description: string;
};

export type SafetyEvalsAtlasEntry = {
  id: string;
  title: string;
  authors?: string;
  year: string;
  url: string;
  status: string;
  statusDetail: string;
  company: string;
  type: string;
  topic: string;
  secondaryTopics?: string[];
  dateAdded?: string;
  card: SafetyEvalsAtlasCardBlock[];
};

export type SafetyEvalsAtlasData = {
  title: string;
  description: string;
  asOf: string;
  fieldNotes?: Record<string, string>;
  topics: SafetyEvalsAtlasTopic[];
  entries: SafetyEvalsAtlasEntry[];
};
