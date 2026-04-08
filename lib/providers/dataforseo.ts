import { env } from "@/lib/env";
import { estimateMonthlySales } from "@/lib/utils/sales-estimation";
import {
  calculateOpportunityScore,
  getCompetitionLevel,
  getDemandLevel,
  getRecommendation,
} from "@/lib/utils/opportunity-score";
import type { ProductProvider } from "@/lib/providers/types";
import type { ProductResearchItem, ProviderSearchParams } from "@/types/product";

async function requestDataForSeo(params: ProviderSearchParams) {
  const auth = Buffer.from(`${env.dataforseoLogin}:${env.dataforseoPassword}`).toString("base64");
  const endpoint =
    params.type === "asin"
      ? "https://api.dataforseo.com/v3/merchant/amazon/product_info/live/advanced"
      : "https://api.dataforseo.com/v3/merchant/amazon/products/search/live/advanced";

  const body =
    params.type === "asin"
      ? [{ asin: params.query, location_code: 2840, language_code: "en", marketplace: params.marketplace.toLowerCase() }]
      : [{ keyword: params.query, location_code: 2840, language_code: "en", marketplace: params.marketplace.toLowerCase() }];

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch DataForSEO results");
  }

  return response.json();
}

function normalizeDataForSeoItem(raw: Record<string, any>, marketplace: string): ProductResearchItem {
  const price = typeof raw.price === "number" ? raw.price : null;
  const boughtPastMonth =
    typeof raw.bought_past_month === "number"
      ? raw.bought_past_month
      : typeof raw.bought_past_month === "string"
        ? Number.parseInt(raw.bought_past_month, 10)
        : null;
  const salesRank = typeof raw.sales_rank === "number" ? raw.sales_rank : null;
  const category = typeof raw.category === "string" ? raw.category : null;
  const estimatedMonthlySales = estimateMonthlySales({ boughtPastMonth, salesRank, category });
  const estimatedMonthlyRevenue = price && estimatedMonthlySales ? price * estimatedMonthlySales : null;
  const opportunityScore = calculateOpportunityScore({
    price,
    rating: typeof raw.rating === "number" ? raw.rating : null,
    reviews: typeof raw.reviews_count === "number" ? raw.reviews_count : null,
    boughtPastMonth,
    estimatedMonthlySales,
  });

  return {
    asin: String(raw.asin ?? ""),
    title: String(raw.title ?? "Unknown product"),
    image: typeof raw.image === "string" ? raw.image : null,
    price,
    rating: typeof raw.rating === "number" ? raw.rating : null,
    reviews: typeof raw.reviews_count === "number" ? raw.reviews_count : null,
    brand: typeof raw.manufacturer === "string" ? raw.manufacturer : null,
    category,
    marketplace,
    salesRank,
    salesRankCategory: typeof raw.sales_rank_category === "string" ? raw.sales_rank_category : category,
    boughtPastMonth,
    estimatedMonthlySales,
    estimatedMonthlyRevenue,
    opportunityScore,
    demandLevel: getDemandLevel(estimatedMonthlySales, boughtPastMonth),
    competitionLevel: getCompetitionLevel(
      typeof raw.reviews_count === "number" ? raw.reviews_count : null,
    ),
    recommendation: getRecommendation(opportunityScore),
    source: "dataforseo",
  };
}

export const dataforseoProvider: ProductProvider = {
  source: "dataforseo",
  isConfigured: Boolean(env.dataforseoLogin && env.dataforseoPassword),
  async searchProducts(params) {
    if (!env.dataforseoLogin || !env.dataforseoPassword) {
      return [];
    }

    const json = await requestDataForSeo(params);
    const payload = json as any;
    const items = Array.isArray(payload?.tasks?.[0]?.result?.[0]?.items)
      ? payload.tasks[0].result[0].items
      : [];
    return items.map((item: Record<string, any>) => normalizeDataForSeoItem(item, params.marketplace));
  },
  async getProductByAsin(asin, marketplace) {
    const results = await dataforseoProvider.searchProducts({ query: asin, type: "asin", marketplace });
    return results[0] ?? null;
  },
};
