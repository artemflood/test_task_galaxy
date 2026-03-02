import type { NextApiRequest, NextApiResponse } from "next";

import { getContracts } from "@/server/contracts";
import type { ContractsApiResponse } from "@/types/contract";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<ContractsApiResponse | { error: string }>,
): void {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed. Use POST." });
    return;
  }

  const contracts = getContracts();
  res.status(200).json({ contracts });
}
