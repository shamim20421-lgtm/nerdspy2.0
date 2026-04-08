import { ArrowUpRight, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScoreRing } from "@/components/ui/score-ring";
import { mockProducts } from "@/lib/data/mock-products";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

export function HeroPreview() {
  const spotlight = mockProducts[0];

  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <Card className="noise-overlay relative overflow-hidden border-white/10 bg-white/8 text-white shadow-[0_30px_120px_rgba(15,23,42,0.45)]">
        <CardContent className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-white/10 text-white">Live market signal deck</Badge>
              <Badge className="bg-primary/15 text-primary">Bought in past month prioritized</Badge>
            </div>
            <div className="rounded-[1.75rem] border border-white/10 bg-white/8 p-5 backdrop-blur-sm">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Signal spotlight</p>
                  <h3 className="mt-3 max-w-xl font-[var(--font-display)] text-2xl font-bold leading-tight">
                    {spotlight.title}
                  </h3>
                </div>
                <ScoreRing score={spotlight.opportunityScore} />
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Monthly sales</p>
                  <p className="mt-2 text-2xl font-bold">{formatNumber(spotlight.estimatedMonthlySales)}</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Revenue</p>
                  <p className="mt-2 text-2xl font-bold">
                    {formatCurrency(spotlight.estimatedMonthlyRevenue)}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-400">BSR</p>
                  <p className="mt-2 text-2xl font-bold">#{formatNumber(spotlight.salesRank)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-[1.75rem] border border-white/10 bg-white/8 p-5">
            {[
              ["Demand", spotlight.demandLevel ?? "N/A"],
              ["Competition", spotlight.competitionLevel ?? "N/A"],
              ["Recommendation", spotlight.recommendation ?? "N/A"],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-2xl bg-white/10 px-4 py-3">
                <span className="text-sm text-slate-300">{label}</span>
                <span className="flex items-center gap-2 text-sm font-semibold text-white">
                  {value}
                  <ArrowUpRight className="h-4 w-4 text-primary" />
                </span>
              </div>
            ))}
            <div className="rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm leading-6 text-slate-100">
              <div className="flex items-center gap-2 font-semibold text-primary">
                <Sparkles className="h-4 w-4" />
                Premium operator insight
              </div>
              <p className="mt-2">
                Price sits inside the healthiest range while review velocity still leaves room for a new entrant.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
