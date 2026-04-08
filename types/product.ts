export type DemandLevel = "Low" | "Medium" | "High" | "Very High";
export type CompetitionLevel = "Low" | "Medium" | "High";
export type Recommendation = "Avoid" | "Watch" | "Good" | "Strong";
export type ProviderSource = "dataforseo" | "rainforest" | "mock";

export type ProductResearchItem = {
  asin: string;
  title: string;
  image: string | null;
  price: number | null;
  rating: number | null;
  reviews: number | null;
  brand: string | null;
  category: string | null;
  marketplace: string;
  salesRank: number | null;
  salesRankCategory: string | null;
  boughtPastMonth: number | null;
  estimatedMonthlySales: number | null;
  estimatedMonthlyRevenue: number | null;
  opportunityScore: number | null;
  demandLevel: DemandLevel | null;
  competitionLevel: CompetitionLevel | null;
  recommendation: Recommendation | null;
  source: ProviderSource;
};

export type ProviderSearchParams = {
  query: string;
  type: "keyword" | "asin";
  marketplace: string;
};

export type DashboardSnapshot = {
  totalSearches: number;
  savedProducts: number;
  trackedProducts: number;
  averageOpportunityScore: number;
  topOpportunities: ProductResearchItem[];
  hotOpportunities: ProductResearchItem[];
  recentSearches: Array<{
    query: string;
    marketplace: string;
    createdAt: string;
    resultCount: number;
  }>;
  categoryBreakdown: Array<{
    category: string;
    count: number;
  }>;
};
