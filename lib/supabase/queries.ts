import { mockDashboardSnapshot, mockProducts } from "@/lib/data/mock-products";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { DashboardSnapshot, ProductResearchItem } from "@/types/product";

function mapSavedProduct(row: Record<string, any>): ProductResearchItem {
  return {
    asin: row.asin,
    title: row.title,
    image: row.image ?? null,
    price: row.price ?? null,
    rating: row.rating ?? null,
    reviews: row.reviews ?? null,
    brand: row.brand ?? null,
    category: row.category ?? null,
    marketplace: row.marketplace,
    salesRank: row.sales_rank ?? null,
    salesRankCategory: row.category ?? null,
    boughtPastMonth: row.bought_past_month ?? null,
    estimatedMonthlySales: row.estimated_monthly_sales ?? null,
    estimatedMonthlyRevenue: row.estimated_monthly_revenue ?? null,
    opportunityScore: row.opportunity_score ?? null,
    demandLevel: null,
    competitionLevel: null,
    recommendation: row.recommendation ?? null,
    source: "mock",
  };
}

export async function getSavedProductsForUser(): Promise<ProductResearchItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return mockProducts.slice(0, 3);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return mockProducts.slice(0, 3);
  }

  const { data, error } = await supabase
    .from("saved_products")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error || !data || data.length === 0) {
    return mockProducts.slice(0, 3);
  }

  return data.map((row) => mapSavedProduct(row));
}

export async function getSearchHistoryForUser(): Promise<DashboardSnapshot["recentSearches"]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return mockDashboardSnapshot.recentSearches;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return mockDashboardSnapshot.recentSearches;
  }

  const { data, error } = await supabase
    .from("search_history")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(6);

  if (error || !data || data.length === 0) {
    return mockDashboardSnapshot.recentSearches;
  }

  return data.map((row) => ({
    query: row.query,
    marketplace: row.marketplace,
    createdAt: row.created_at,
    resultCount: row.result_count,
  }));
}
