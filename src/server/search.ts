import { openai } from "@/server/openai";
import type { Contract, SearchResultContract } from "@/types/contract";

type AiSearchResponse = {
  relevantIds: string[];
  companySummaries: Partial<Record<string, string>>;
};

function normalize(value: string): string {
  return value.trim().toLowerCase();
}

export function searchContractsBySubstring(
  contracts: Contract[],
  rawQuery: string,
): SearchResultContract[] {
  const query = normalize(rawQuery);

  if (!query) {
    return [];
  }

  return contracts.filter((contract) => {
    const haystack = [
      contract.title,
      contract.description,
      contract.company,
      ...contract.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

export async function searchContractsWithAi(
  contracts: Contract[],
  query: string,
): Promise<AiSearchResponse | null> {
  if (!openai) {
    return null;
  }

  try {
    const contractsForPrompt = contracts.map((contract) => ({
      id: contract.id,
      title: contract.title,
      description: contract.description,
      company: contract.company,
      tags: contract.tags,
    }));

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are a contract search engine. Return strictly valid JSON with keys relevantIds (string[]) and companySummaries (object where key is contract id and value is a concise 1-2 sentence overview of provider company, around 180-300 characters).",
        },
        {
          role: "user",
          content: JSON.stringify({
            query,
            contracts: contractsForPrompt,
            constraints: {
              maxResults: 10,
              summaryLength: "1-2 sentences, around 180-300 chars",
            },
          }),
        },
      ],
    });

    const content = completion.choices[0]?.message.content;
    if (!content) {
      return null;
    }

    const parsed = JSON.parse(content) as AiSearchResponse;
    if (!Array.isArray(parsed.relevantIds) || !parsed.companySummaries) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}
