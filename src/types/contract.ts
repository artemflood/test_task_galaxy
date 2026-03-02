export type Contract = {
  id: string;
  title: string;
  description: string;
  company: string;
  location: string;
  type: "one-time" | "retainer" | "subscription" | "milestone";
  budget: number;
  currency: "USD" | "EUR" | "GBP";
  publishedAt: string;
  tags: string[];
};

export type ContractsApiResponse = {
  contracts: Contract[];
};

export type SearchRequestBody = {
  query: string;
};

export type SearchResultContract = Contract & {
  aiCompanySummary?: string;
};

export type SearchApiResponse = {
  query: string;
  total: number;
  results: SearchResultContract[];
};
