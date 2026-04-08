"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, GitCompareArrows, Radar, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScoreRing } from "@/components/ui/score-ring";
import { formatCurrency, formatNumber } from "@/lib/utils/format";
import type { ProductResearchItem } from "@/types/product";

function getRecommendationTone(recommendation: ProductResearchItem["recommendation"]) {
  if (recommendation === "Strong") return "success";
  if (recommendation === "Good") return "default";
  if (recommendation === "Watch") return "warning";
  return "danger";
}

export function ProductCard({ product }: { product: ProductResearchItem }) {
  return (
    <Card className="group overflow-hidden border-slate-200/80 transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_rgba(15,23,42,0.14)]">
      <CardContent className="space-y-5 p-5">
        <div className="flex gap-4">
          <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-[1.5rem] bg-slate-100">
            {product.image ? (
              <Image src={product.image} alt={product.title} fill className="object-cover transition duration-500 group-hover:scale-105" />
            ) : null}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{product.category}</p>
                <h3 className="mt-2 line-clamp-2 font-[var(--font-display)] text-lg font-bold text-ink">
                  {product.title}
                </h3>
              </div>
              <ScoreRing score={product.opportunityScore} size={70} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone={getRecommendationTone(product.recommendation)}>{product.recommendation}</Badge>
              <Badge tone="outline">{product.demandLevel} demand</Badge>
              {product.source === "mock" ? <Badge>Demo Data</Badge> : null}
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <MetricCard label="Price" value={formatCurrency(product.price)} />
          <MetricCard label="Bought / month" value={formatNumber(product.boughtPastMonth)} />
          <MetricCard label="Est. sales" value={formatNumber(product.estimatedMonthlySales)} />
          <MetricCard label="Revenue" value={formatCurrency(product.estimatedMonthlyRevenue)} />
        </div>

        <div className="grid gap-3 text-sm text-slate-600 sm:grid-cols-4">
          <InfoPill label="Rating" value={product.rating ? `${product.rating} / 5` : "N/A"} />
          <InfoPill label="Reviews" value={formatNumber(product.reviews)} />
          <InfoPill label="BSR" value={product.salesRank ? `#${formatNumber(product.salesRank)}` : "N/A"} />
          <InfoPill label="Brand" value={product.brand ?? "Unknown"} />
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href={`/research/${product.asin}?marketplace=${product.marketplace}`}>
            <Button variant="dark">
              <Radar className="mr-2 h-4 w-4" />
              View details
            </Button>
          </Link>
          <Button variant="secondary">
            <Bookmark className="mr-2 h-4 w-4" />
            Save
          </Button>
          <Button variant="secondary">
            <TrendingUp className="mr-2 h-4 w-4" />
            Track
          </Button>
          <Link href={`/compare?asins=${product.asin}`}>
            <Button variant="secondary">
              <GitCompareArrows className="mr-2 h-4 w-4" />
              Compare
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric-gradient rounded-[1.5rem] border border-orange-100 p-4">
      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{label}</p>
      <p className="mt-2 text-xl font-bold text-ink">{value}</p>
    </div>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-1 font-semibold text-ink">{value}</p>
    </div>
  );
}
