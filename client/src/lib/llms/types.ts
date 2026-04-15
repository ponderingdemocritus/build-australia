export type LlmSection = {
  heading: string;
  body?: string[];
  bullets?: string[];
};

export type LlmPage = {
  title: string;
  url: string;
  description: string;
  includeInIndex: boolean;
  includeInFull: boolean;
  sections: LlmSection[];
};

export type LlmLink = {
  title: string;
  url: string;
  description?: string;
  optional?: boolean;
};
