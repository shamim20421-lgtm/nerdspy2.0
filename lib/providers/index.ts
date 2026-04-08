import { unstable_cache } from "next/cache";

import { env, getProviderMode } from "@/lib/env";
import { mockProvider } from "@/lib/providers/mock";
import { rainforestProvider } from "@/lib/providers/rainforest";
import { dataforseoProvider } from "@/lib/providers/dataforseo";
import type { ProductProvider } from "@/lib/providers/types";
import type { ProductResearchItem, ProviderSearchParams } from "@/types/product";

const providerMap: Record<"mock" | "dataforseo" | "rainforest", ProductProvider> = {
  mock: mockProvider,
  dataforseo: dataforseoProvider,
  rainforest: rainforestProvider,
};

export function getActiveProvider() {
  const configuredMode = getProviderMode();
  const selected = providerMap[configuredMode];
  if (selected.isConfigured) {
    return selected;
  }
  if (rainforestProvider.isConfigured) return rainforestProvider;
  if (dataforseoProvider.isConfigured) return dataforseoProvider;
  return mockProvider;
}

export function getProviderStatus() {
  return {
    selected: getActiveProvider().source,
    dataforseo: dataforseoProvider.isConfigured,
    rainforest: rainforestProvider.isConfigured,
    mock: true,
    supabase: Boolean(env.nextPublicSupabaseUrl && env.nextPublicSupabaseAnonKey),
  };
}

export async function searchProducts(params: ProviderSearchParams): Promise<ProductResearchItem[]> {
  const provider = getActiveProvider();
  const key = [`research-${provider.source}`, params.query, params.type, params.marketplace];
  const cached = unstable_cache(
    async () => provider.searchProducts(params),
    key,
    { revalidate: 60 * 30 },
  );
  return cached();
}

export async function getProductByAsin(asin: string, marketplace: string) {
  return getActiveProvider().getProductByAsin(asin, marketplace);
}
