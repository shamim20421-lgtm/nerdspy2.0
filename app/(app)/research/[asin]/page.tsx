import Image from "next/image";
import { notFound } from "next/navigation";

import { ProfitCalculator } from "@/components/research/profit-calculator";
import { RevenueChart } from "@/components/research/revenue-chart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScoreRing } from "@/components/ui/score-ring";
import { getProductByAsin } from "@/lib/providers";
import { mockProducts } from "@/lib/data/mock-products";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

export default async function ProductDetailsPage({
  params,
  searchParams,
}: {
  params: Promise<{ asin: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const routeParams = await params;
  const queryParams = await searchParams;
  const marketplace = typeof queryParams.marketplace === "string" ? queryParams.marketplace : "US";
  const product = await getProductByAsin(routeParams.asin, marketplace);

  if (!product) {
    notFound();
  }

  const relatedProducts = mockProducts
    .filter((item) => item.asin !== product.asin && item.category === product.category)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <CardContent className="grid gap-6 p-6 lg:grid-cols-[320px_1fr]">
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.75rem] bg-slate-100">
            {product.image ? <Image src={product.image} alt={product.title} fill sizes="100vw" className="object-cover" /> : null}
          </div>
          <div className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-5">
              <div className="space-y-3">
                <Badge>{product.source === "mock" ? "Demo Data" : product.source}</Badge>
                <h1 className="font-[var(--font-display)] text-3xl font-bold text-ink">{product.title}</h1>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">ASIN {product.asin}</p>
              </div>
              <ScoreRing score={product.opportunityScore} size={110} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                ["Price", formatCurrency(product.price)],
                ["Bought / month", formatNumber(product.boughtPastMonth)],
                ["Est. sales", formatNumber(product.estimatedMonthlySales)],
                ["Revenue", formatCurrency(product.estimatedMonthlyRevenue)],
              ].map(([label, value]) => (
                <div key={label} className="metric-gradient rounded-[1.5rem] border border-orange-100 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
                  <p className="mt-2 text-xl font-bold text-ink">{value}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="outline">{product.demandLevel} demand</Badge>
              <Badge tone="outline">{product.competitionLevel} competition</Badge>
              <Badge tone="default">{product.recommendation}</Badge>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button>Save product</Button>
              <Button variant="secondary">Track ASIN</Button>
              <Button variant="secondary">Add to compare</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <Card>
          <CardContent className="space-y-5">
            <h2 className="font-[var(--font-display)] text-2xl font-bold text-ink">Demand analysis</h2>
            <RevenueChart monthlyRevenue={product.estimatedMonthlyRevenue} />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            {[
              ["Rating", product.rating ? `${product.rating} / 5` : "N/A"],
              ["Reviews", formatNumber(product.reviews)],
              ["Sales rank", product.salesRank ? `#${formatNumber(product.salesRank)}` : "N/A"],
              ["Brand", product.brand ?? "Unknown"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl border border-slate-200 p-4">
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
                <p className="mt-2 text-xl font-bold text-ink">{value}</p>
              </div>
            ))}
            <div className="sm:col-span-2 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-700">Notes</p>
              <textarea
                className="mt-3 min-h-32 w-full rounded-2xl border border-slate-200 bg-white p-4 text-sm outline-none"
                defaultValue="Early signal: good demand-to-review ratio. Validate packaging cost before sourcing."
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="font-[var(--font-display)] text-2xl font-bold text-ink">Profit calculator</h2>
        <ProfitCalculator monthlySales={product.estimatedMonthlySales} />
      </div>

      <div className="space-y-4">
        <h2 className="font-[var(--font-display)] text-2xl font-bold text-ink">Related products</h2>
        <div className="grid gap-5 xl:grid-cols-3">
          {relatedProducts.map((related) => (
            <Card key={related.asin}>
              <CardContent className="space-y-3 p-5">
                <p className="font-semibold text-ink">{related.title}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Score</span>
                  <span className="font-bold text-ink">{related.opportunityScore}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Revenue</span>
                  <span className="font-bold text-ink">{formatCurrency(related.estimatedMonthlyRevenue)}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
