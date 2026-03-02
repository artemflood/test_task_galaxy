import { CONTRACTS_SEED } from "@/data/contracts.seed";
import type { Contract } from "@/types/contract";

export function getContracts(): Contract[] {
  return [...CONTRACTS_SEED].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}
