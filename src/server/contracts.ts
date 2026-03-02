import { CONTRACTS_SEED } from "@/data/contracts.seed";
import type { Contract } from "@/types/contract";

const TARGET_CONTRACTS_COUNT = 200;

function buildContractsDataset(base: Contract[], targetCount: number): Contract[] {
  if (base.length >= targetCount) {
    return base.slice(0, targetCount);
  }

  const generated: Contract[] = [];

  for (let idx = 0; idx < targetCount; idx += 1) {
    const source = base[idx % base.length];
    const cycle = Math.floor(idx / base.length);
    const id = `ctr-${String(idx + 1).padStart(3, "0")}`;

    const sourceDate = new Date(source.publishedAt);
    sourceDate.setDate(sourceDate.getDate() - cycle * 30);
    sourceDate.setMinutes(sourceDate.getMinutes() - (idx % base.length) * 5);

    generated.push({
      ...source,
      id,
      title: cycle === 0 ? source.title : `${source.title} • Batch ${cycle + 1}`,
      budget: Math.max(
        1000,
        Math.round(source.budget * (1 + cycle * 0.04 + ((idx % 7) - 3) * 0.01)),
      ),
      publishedAt: sourceDate.toISOString(),
      tags: cycle === 0 ? source.tags : [...source.tags, `batch-${cycle + 1}`],
    });
  }

  return generated;
}

export function getContracts(): Contract[] {
  return buildContractsDataset(CONTRACTS_SEED, TARGET_CONTRACTS_COUNT).sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}
