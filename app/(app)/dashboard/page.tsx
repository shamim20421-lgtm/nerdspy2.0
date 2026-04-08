import { ArrowUpRight, Flame, Search } from "lucide-react";

import { CategoryChart } from "@/components/dashboard/category-chart";
import { ProductCard } from "@/components/research/product-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getDashboardSnapshot } from "@/lib/data/dashboard";
import { formatNumber } from "@/lib/utils/format";

export default async function DashboardPage() {
  const snapshot = await getDashboardSnapshot();

  return (
    <div className="space-y-6">
      <div className="grid gap-5 xl:grid-cols-5">
        {[
          ["Total searches", formatNumber(snapshot.totalSearches)],
          ["Saved products", formatNumber(snapshot.savedProducts)],
          ["Tracked products", formatNumber(snapshot.trackedProducts)],
          ["Top opportunities", formatNumber(snapshot.topOpportunities.length)],
          ["Avg. score", formatNumber(snapshot.averageOpportunityScore)],
        ].map(([label, value], index) => (
          <Card key={label} className={index === 0 ? "bg-gradient-to-br from-ink via-navy to-slateRich text-white" : ""}>
            <CardContent>
              <p className={`text-sm ${index === 0 ? "text-slate-300" : "text-slate-500"}`}>{label}</p>
              <p className="mt-3 font-[var(--font-display)] text-4xl font-bold">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <Card>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <Badge tone="outline">Market mix</Badge>
                <h2 className="mt-3 font-[var(--font-display)] text-2xl font-bold text-ink">
                  Category breakdown
                </h2>
              </div>
              <ArrowUpRight className="h-5 w-5 text-primary" />
            </div>
            <CategoryChart data={snapshot.categoryBreakdown} />
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-ink via-navy to-slateRich text-white">
          <CardContent className="space-y-5">
            <Badge className="bg-primary/15 text-primary">Recent searches</Badge>
            <div className="space-y-3">
              {snapshot.recentSearches.map((searchItem) => (
                <div key={`${searchItem.query}-${searchItem.createdAt}`} className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
                      <Search className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{searchItem.query}</p>
                      <p className="text-sm text-slate-300">
                        {searchItem.marketplace} • {searchItem.resultCount} results
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400">
                    {new Date(searchItem.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <Badge tone="outline">Top opportunities</Badge>
              <h2 className="mt-3 font-[var(--font-display)] text-2xl font-bold text-ink">
                Winning products surfaced today
              </h2>
            </div>
          </div>
          {snapshot.topOpportunities.map((product) => (
            <ProductCard key={product.asin} product={product} />
          ))}
        </div>
        <Card className="h-fit">
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Flame className="h-5 w-5 text-primary" />
              <h2 className="font-[var(--font-display)] text-xl font-bold text-ink">Hot opportunities</h2>
            </div>
            {snapshot.hotOpportunities.map((product) => (
              <div key={product.asin} className="rounded-2xl border border-slate-200 p-4">
                <p className="line-clamp-2 font-semibold text-ink">{product.title}</p>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-500">Score</span>
                  <span className="font-bold text-ink">{product.opportunityScore}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
