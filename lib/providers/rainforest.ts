import { env } from "@/lib/env";
import { estimateMonthlySales } from "@/lib/utils/sales-estimation";
import {
  calculateOpportunityScore,
  getCompetitionLevel,
  getDemandLevel,
  getRecommendation,
} from "@/lib/utils/opportunity-score";
import type { ProductProvider } from "@/lib/providers/types";
import type { ProductResearchItem } from "@/types/product";

async function requestRainforest(query: string, type: "keyword" | "asin", marketplace: string) {
  const base = new URL("https://api.rainforestapi.com/request");
  base.searchParams.set("api_key", env.rainforestApiKey ?? "");
  base.searchParams.set("amazon_domain", marketplace === "US" ? "amazon.com" : `amazon.${marketplace.toLowerCase()}`);
  base.searchParams.set("type", type === "asin" ? "product" : "search");
  if (type === "asin") {
    base.searchParams.set("asin", query);
  } else {
    base.searchParams.set("search_term", query);
  }

  console.log("Rainforest API Request URL:", base.toString());
  const response = await fetch(base.toString(), { cache: "no-store" });
  console.log("Rainforest API Response Status:", response.status, response.statusText);
  if (!response.ok) {
    const errorText = await response.text();
    console.error("Rainforest API Error Response:", errorText);
    throw new Error("Failed to fetch Rainforest results");
  }

  return response.json();
}

function normalizeRainforestItem(raw: Record<string, any>, marketplace: string): ProductResearchItem {
  const rawPrice = raw.price as { value?: number } | number | undefined;
  const price =
    typeof rawPrice === "object" && rawPrice && typeof rawPrice.value === "number"
      ? rawPrice.value
      : typeof rawPrice === "number"
        ? rawPrice
        : null;
  const boughtPastMonth =
    typeof raw.bought_in_past_month === "number" ? raw.bought_in_past_month : null;
  const salesRank =
    typeof raw.sales_rank === "number"
      ? raw.sales_rank
      : typeof raw.best_seller_rank === "number"
        ? raw.best_seller_rank
        : null;
  const categories = Array.isArray(raw.categories) ? raw.categories : [];
  const category = typeof categories[0]?.name === "string" ? categories[0].name : null;
  const estimatedMonthlySales = estimateMonthlySales({ boughtPastMonth, salesRank, category });
  const estimatedMonthlyRevenue = price && estimatedMonthlySales ? price * estimatedMonthlySales : null;
  const reviews = typeof raw.ratings_total === "number" ? raw.ratings_total : null;
  const rating = typeof raw.rating === "number" ? raw.rating : null;
  const opportunityScore = calculateOpportunityScore({
    price,
    rating,
    reviews,
    boughtPastMonth,
    estimatedMonthlySales,
  });

  return {
    asin: String(raw.asin ?? ""),
    title: String(raw.title ?? "Unknown product"),
    image: typeof raw.image === "string" ? raw.image : null,
    price,
    rating,
    reviews,
    brand: typeof raw.brand === "string" ? raw.brand : null,
    category,
    marketplace,
    salesRank,
    salesRankCategory: category,
    boughtPastMonth,
    estimatedMonthlySales,
    estimatedMonthlyRevenue,
    opportunityScore,
    demandLevel: getDemandLevel(estimatedMonthlySales, boughtPastMonth),
    competitionLevel: getCompetitionLevel(reviews),
    recommendation: getRecommendation(opportunityScore),
    source: "rainforest",
  };
}

export const rainforestProvider: ProductProvider = {
  source: "rainforest",
  isConfigured: Boolean(env.rainforestApiKey),
  async searchProducts({ query, type, marketplace }) {
    if (!env.rainforestApiKey) {
      return [];
    }

    const json = await requestRainforest(query, type, marketplace);
    const payload = json as any;
    const items =
      type === "asin"
        ? payload?.product
          ? [payload.product]
          : []
        : Array.isArray(payload?.search_results)
          ? payload.search_results
          : [];

    return items.map((item: Record<string, any>) => normalizeRainforestItem(item, marketplace));
  },
  async getProductByAsin(asin, marketplace) {
    const json = await requestRainforest(asin, "asin", marketplace);
    const payload = json as any;
    return payload?.product ? normalizeRainforestItem(payload.product, marketplace) : null;
  },
};
