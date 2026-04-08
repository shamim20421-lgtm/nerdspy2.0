import Image from "next/image";

import { Card, CardContent } from "@/components/ui/card";
import { searchProducts } from "@/lib/providers";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const asinsParam = typeof params.asins === "string" ? params.asins : "B0NERDSPY01,B0NERDSPY02,B0NERDSPY03";
  const asins = asinsParam.split(",").slice(0, 3);
  const results = await Promise.all(
    asins.map((asin) => searchProducts({ query: asin, type: "asin", marketplace: "US" }).then((items) => items[0])),
  );
  const products = results.filter((product): product is NonNullable<(typeof results)[number]> => Boolean(product));

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-ink via-navy to-slateRich text-white">
        <CardContent className="p-6">
          <h1 className="font-[var(--font-display)] text-3xl font-bold">Compare up to 3 products side by side</h1>
          <p className="mt-3 max-w-2xl text-slate-300">
            See pricing, demand, competition, and monetization potential in one polished decision surface.
          </p>
        </CardContent>
      </Card>
      <div className="grid gap-6 xl:grid-cols-3">
        {products.map((product) => (
          <Card key={product.asin}>
            <CardContent className="space-y-5 p-5">
              <div className="relative h-52 overflow-hidden rounded-[1.5rem] bg-slate-100">
                {product.image ? <Image src={product.image} alt={product.title} fill sizes="100vw" className="object-cover" /> : null}
              </div>
              <div>
                <h2 className="line-clamp-2 font-[var(--font-display)] text-2xl font-bold text-ink">{product.title}</h2>
                <p className="mt-2 text-sm uppercase tracking-[0.24em] text-slate-400">{product.asin}</p>
              </div>
              <div className="space-y-3">
                {[
                  ["Price", formatCurrency(product.price)],
                  ["Reviews", formatNumber(product.reviews)],
                  ["Rating", product.rating ? `${product.rating} / 5` : "N/A"],
                  ["Rank", product.salesRank ? `#${formatNumber(product.salesRank)}` : "N/A"],
                  ["Bought / month", formatNumber(product.boughtPastMonth)],
                  ["Est. sales", formatNumber(product.estimatedMonthlySales)],
                  ["Revenue", formatCurrency(product.estimatedMonthlyRevenue)],
                  ["Score", formatNumber(product.opportunityScore)],
                  ["Recommendation", product.recommendation ?? "N/A"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
                    <span className="text-sm text-slate-500">{label}</span>
                    <span className="font-semibold text-ink">{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
