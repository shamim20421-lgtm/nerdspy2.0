export function estimateMonthlySales({
  boughtPastMonth,
  salesRank,
  category,
}: {
  boughtPastMonth: number | null;
  salesRank: number | null;
  category?: string | null;
}) {
  if (boughtPastMonth && boughtPastMonth > 0) {
    return boughtPastMonth;
  }

  if (!salesRank || salesRank <= 0) {
    return null;
  }

  const categoryMultiplier = getCategoryMultiplier(category);
  const estimated = Math.round((8000 / Math.sqrt(salesRank)) * categoryMultiplier);
  return Math.max(estimated, 15);
}

function getCategoryMultiplier(category?: string | null) {
  if (!category) {
    return 1;
  }

  const normalized = category.toLowerCase();
  if (normalized.includes("home")) return 1.1;
  if (normalized.includes("beauty")) return 1.2;
  if (normalized.includes("office")) return 0.95;
  if (normalized.includes("electronics")) return 0.9;
  if (normalized.includes("kitchen")) return 1.05;
  return 1;
}
