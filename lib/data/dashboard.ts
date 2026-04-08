import { mockDashboardSnapshot, mockProducts } from "@/lib/data/mock-products";
import { getProviderStatus } from "@/lib/providers";
import { getSavedProductsForUser, getSearchHistoryForUser } from "@/lib/supabase/queries";
import type { DashboardSnapshot, ProductResearchItem } from "@/types/product";

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  const savedProducts = await getSavedProductsForUser();
  const recentSearches = await getSearchHistoryForUser();

  return {
    ...mockDashboardSnapshot,
    savedProducts: savedProducts.length,
    recentSearches,
  };
}

export async function getSavedProducts(): Promise<ProductResearchItem[]> {
  return getSavedProductsForUser();
}

export async function getTrackedProducts(): Promise<
  Array<
    ProductResearchItem & {
      lastUpdated: string;
      rankDelta: number;
      priceDelta: number;
    }
  >
> {
  return mockProducts.slice(0, 4).map((product, index) => ({
    ...product,
    lastUpdated: new Date(Date.now() - index * 1000 * 60 * 45).toISOString(),
    rankDelta: index % 2 === 0 ? -120 : 95,
    priceDelta: index % 2 === 0 ? 1.5 : -0.8,
  }));
}

export async function getSettingsSnapshot() {
  return {
    providerStatus: getProviderStatus(),
    cacheTtlMinutes: 30,
    modeLabel:
      getProviderStatus().selected === "mock"
        ? "Demo mode is active. Add API credentials to unlock live provider searches."
        : "Live provider mode is active.",
  };
}
