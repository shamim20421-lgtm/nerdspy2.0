"use client";

import React from "react";
import { useMemo, useState } from "react";
import Link from "next/link";
import { BarChart3, Layers3, SlidersHorizontal } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProductCard } from "@/components/research/product-card";
import { formatCurrency, formatNumber } from "@/lib/utils/format";
import type { ProductResearchItem } from "@/types/product";

type SortKey = "opportunity" | "sales" | "reviews" | "price" | "rank";

export function ResearchResults({
  initialProducts,
}: {
  initialProducts: ProductResearchItem[];
}) {
  const [view, setView] = useState<"cards" | "table">("cards");
  const [sortBy, setSortBy] = useState<SortKey>("opportunity");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minReviews, setMinReviews] = useState("");
  const [minMonthlySales, setMinMonthlySales] = useState("");
  const [category, setCategory] = useState("");

  const uniqueInitialProducts = useMemo(() => {
    const seen = new Set<string>();
    return initialProducts.filter((item) => {
      const key = item.asin?.trim();

      if (!key) return true;
      if (seen.has(key)) return false;

      seen.add(key);
      return true;
    });
  }, [initialProducts]);

  const products = useMemo(() => {
    const sorted = [...uniqueInitialProducts]
      .filter((item) => (minPrice ? (item.price ?? 0) >= Number(minPrice) : true))
      .filter((item) => (maxPrice ? (item.price ?? 0) <= Number(maxPrice) : true))
      .filter((item) => (minReviews ? (item.reviews ?? 0) >= Number(minReviews) : true))
      .filter((item) =>
        minMonthlySales ? (item.estimatedMonthlySales ?? 0) >= Number(minMonthlySales) : true,
      )
      .filter((item) =>
        category ? item.category?.toLowerCase().includes(category.toLowerCase()) : true,
      );

    sorted.sort((a, b) => {
      const map: Record<SortKey, number> = {
        opportunity: (b.opportunityScore ?? 0) - (a.opportunityScore ?? 0),
        sales: (b.estimatedMonthlySales ?? 0) - (a.estimatedMonthlySales ?? 0),
        reviews: (a.reviews ?? 0) - (b.reviews ?? 0),
        price: (b.price ?? 0) - (a.price ?? 0),
        rank: (a.salesRank ?? Infinity) - (b.salesRank ?? Infinity),
      };
      return map[sortBy];
    });

    return sorted;
  }, [category, uniqueInitialProducts, maxPrice, minMonthlySales, minPrice, minReviews, sortBy]);

  return (
    <div className="grid gap-6 xl:grid-cols-[290px_1fr]">
      <Card className="h-fit xl:sticky xl:top-6">
        <CardContent className="space-y-5">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-4 w-4 text-primary" />
            <h2 className="font-[var(--font-display)] text-lg font-bold text-ink">Filters</h2>
          </div>

          <FilterInput label="Min price" value={minPrice} onChange={setMinPrice} />
          <FilterInput label="Max price" value={maxPrice} onChange={setMaxPrice} />
          <FilterInput label="Min reviews" value={minReviews} onChange={setMinReviews} />
          <FilterInput
            label="Min monthly sales"
            value={minMonthlySales}
            onChange={setMinMonthlySales}
          />
          <FilterInput label="Category" value={category} onChange={setCategory} />

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-600">Sort by</label>
            <select
              className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortKey)}
            >
              <option value="opportunity">Opportunity</option>
              <option value="sales">Estimated sales</option>
              <option value="reviews">Reviews</option>
              <option value="price">Price</option>
              <option value="rank">Rank</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge tone="outline">{products.length} results</Badge>
            <Badge tone="outline">Saved</Badge>
            <Badge tone="outline">Compare</Badge>
            <Badge tone="outline">Search History</Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={view === "cards" ? "dark" : "secondary"}
              size="sm"
              onClick={() => setView("cards")}
            >
              <Layers3 className="mr-2 h-4 w-4" />
              Cards
            </Button>
            <Button
              variant={view === "table" ? "dark" : "secondary"}
              size="sm"
              onClick={() => setView("table")}
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Table
            </Button>
          </div>
        </div>

        {products.length === 0 ? (
          <Card>
            <CardContent className="flex min-h-[280px] flex-col items-center justify-center text-center">
              <Badge>No matching products</Badge>
              <h3 className="mt-4 font-[var(--font-display)] text-2xl font-bold text-ink">
                Tweak your filters to surface a wider opportunity set.
              </h3>
            </CardContent>
          </Card>
        ) : view === "cards" ? (
          <div className="grid gap-5">
            {products.map((product, index) => (
              <ProductCard key={`${product.asin || "product"}-${index}`} product={product} />
            ))}
          </div>
        ) : (
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    {["Product", "Price", "Sales", "Revenue", "Reviews", "BSR", "Score"].map(
                      (header) => (
                        <th key={header} className="px-5 py-4 font-semibold">
                          {header}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {products.map((product, index) => (
                    <tr
                      key={`${product.asin || "product"}-${index}`}
                      className="border-t border-slate-100"
                    >
                      <td className="px-5 py-4">
                        <Link
                          href={`/research/${product.asin}?marketplace=${product.marketplace}`}
                          className="font-semibold text-ink hover:text-primary"
                        >
                          {product.title}
                        </Link>
                      </td>
                      <td className="px-5 py-4">{formatCurrency(product.price)}</td>
                      <td className="px-5 py-4">{formatNumber(product.estimatedMonthlySales)}</td>
                      <td className="px-5 py-4">
                        {formatCurrency(product.estimatedMonthlyRevenue)}
                      </td>
                      <td className="px-5 py-4">{formatNumber(product.reviews)}</td>
                      <td className="px-5 py-4">#{formatNumber(product.salesRank)}</td>
                      <td className="px-5 py-4 font-bold text-ink">
                        {formatNumber(product.opportunityScore)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {products.length > 0 ? (
          <div className="fixed bottom-4 left-4 right-4 z-30 xl:left-[calc(290px+4rem)] xl:right-8">
            <Card className="border-slate-200/80 bg-white/92 shadow-[0_20px_60px_rgba(15,23,42,0.18)] backdrop-blur-xl">
              <CardContent className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
                    Compare tray
                  </p>
                  <h3 className="mt-2 font-[var(--font-display)] text-xl font-bold text-ink">
                    Ready to compare your shortlist?
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {products.slice(0, 3).map((product, index) => (
                    <div
                      key={`${product.asin || "product"}-${index}`}
                      className="rounded-2xl border border-slate-200 px-4 py-2 text-sm"
                    >
                      <p className="max-w-40 truncate font-semibold text-ink">{product.asin}</p>
                      <p className="text-slate-500">{formatCurrency(product.price)}</p>
                    </div>
                  ))}

                  <Link
                    href={`/compare?asins=${products
                      .slice(0, 3)
                      .map((item) => item.asin)
                      .join(",")}`}
                  >
                    <Button>Open compare</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function FilterInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-600">{label}</label>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm"
      />
    </div>
  );
}