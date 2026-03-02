import type { NextApiRequest, NextApiResponse } from "next";

import { getContracts } from "@/server/contracts";
import { hasOpenAiKey } from "@/server/openai";
import {
  searchContractsBySubstring,
  searchContractsWithAi,
} from "@/server/search";
import type {
  SearchApiResponse,
  SearchRequestBody,
  SearchResultContract,
} from "@/types/contract";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<SearchApiResponse | { error: string }>,
): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed. Use POST." });
    return;
  }

  const body = (req.body ?? {}) as Partial<SearchRequestBody>;
  const query = body.query?.trim() ?? "";

  if (!query) {
    res.status(200).json({ query, total: 0, results: [] });
    return;
  }

  const contracts = getContracts();
  const substringMatches = searchContractsBySubstring(contracts, query);
  const byId = new Map<string, SearchResultContract>(
    substringMatches.map((contract) => [contract.id, contract]),
  );

  if (hasOpenAiKey) {
    const aiResult = await searchContractsWithAi(contracts, query);

    if (aiResult) {
      for (const id of aiResult.relevantIds) {
        const contract = contracts.find((item) => item.id === id);
        if (!contract) {
          continue;
        }

        const aiCompanySummary = aiResult.companySummaries[id];
        byId.set(id, {
          ...contract,
          aiCompanySummary:
            typeof aiCompanySummary === "string" ? aiCompanySummary : undefined,
        });
      }
    }
  }

  const results = Array.from(byId.values());
  res.status(200).json({ query, total: results.length, results });
}
