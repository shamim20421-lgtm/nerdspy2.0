const cache = new Map<string, any>();

import type { ProductResearchItem } from "@/types/product";

// 🔥 Estimate sales (Helium10-style logic)
function estimateSales(rank: number | null) {
  if (!rank) return null;
  if (rank < 100) return 5000;
  if (rank < 500) return 2000;
  if (rank < 2000) return 800;
  if (rank < 10000) return 200;
  return 50;
}

// 🔥 Opportunity score
function calculateScore({
  price,
  reviews,
  estimatedSales,
  rating,
}: any) {
  let score = 0;

  if ((estimatedSales ?? 0) > 1000) score += 40;
  if ((reviews ?? 0) < 300) score += 25;
  if ((price ?? 0) > 15 && (price ?? 0) < 60) score += 20;
  if ((rating ?? 0) >= 4) score += 15;

  return Math.min(score, 100);
}

export async function searchProducts({
  query,
  marketplace,
}: {
  query: string;
  marketplace: string;
}): Promise<ProductResearchItem[]> {
  const cacheKey = `${query}-${marketplace}`;

  // ✅ CACHE
  if (cache.has(cacheKey)) {
    console.log("CACHE HIT");
    return cache.get(cacheKey);
  }

  // Use the active provider (mock, rainforest, or dataforseo)
  const { getActiveProvider } = await import("@/lib/providers/index");
  const provider = getActiveProvider();
  const result = await provider.searchProducts({ query, type: "keyword", marketplace });
  console.log(`[Provider: ${provider.source}] Full API Response:`, JSON.stringify(result, null, 2));
  return result;
}