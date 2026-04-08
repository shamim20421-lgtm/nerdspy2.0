import type {
  CompetitionLevel,
  DemandLevel,
  ProductResearchItem,
  Recommendation,
} from "@/types/product";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function calculateOpportunityScore(item: Pick<
  ProductResearchItem,
  "price" | "rating" | "reviews" | "boughtPastMonth" | "estimatedMonthlySales"
>) {
  let score = 50;

  const sales = item.estimatedMonthlySales ?? 0;
  const reviews = item.reviews ?? 0;
  const price = item.price ?? 0;
  const rating = item.rating ?? 0;
  const boughtPastMonth = item.boughtPastMonth ?? 0;

  score += clamp(sales / 45, 0, 24);
  score += clamp(boughtPastMonth / 70, 0, 16);
  score += price >= 18 && price <= 85 ? 12 : price > 0 ? -8 : 0;
  score += reviews <= 180 ? 10 : -clamp(reviews / 120, 0, 14);
  score += rating >= 4.6 ? -8 : rating >= 4.1 ? 4 : -12;

  return clamp(Math.round(score), 0, 100);
}

export function getDemandLevel(
  monthlySales: number | null,
  boughtPastMonth: number | null,
): DemandLevel | null {
  const demand = boughtPastMonth ?? monthlySales;
  if (!demand) return null;
  if (demand >= 2000) return "Very High";
  if (demand >= 900) return "High";
  if (demand >= 300) return "Medium";
  return "Low";
}

export function getCompetitionLevel(reviews: number | null): CompetitionLevel | null {
  if (reviews === null) return null;
  if (reviews <= 150) return "Low";
  if (reviews <= 700) return "Medium";
  return "High";
}

export function getRecommendation(score: number | null): Recommendation | null {
  if (score === null) return null;
  if (score >= 80) return "Strong";
  if (score >= 62) return "Good";
  if (score >= 45) return "Watch";
  return "Avoid";
}
