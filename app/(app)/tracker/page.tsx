import { ArrowDownRight, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getTrackedProducts } from "@/lib/data/dashboard";
import { formatCurrency, formatNumber } from "@/lib/utils/format";

export default async function TrackerPage() {
  const products = await getTrackedProducts();

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="outline">Tracker</Badge>
        <h1 className="mt-3 font-[var(--font-display)] text-3xl font-bold text-ink">Watched ASINs</h1>
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                {["Product", "Latest price", "Latest rank", "Bought / month", "Last updated", "Movement"].map((header) => (
                  <th key={header} className="px-5 py-4 font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.asin} className="border-t border-slate-100">
                  <td className="px-5 py-4 font-semibold text-ink">{product.title}</td>
                  <td className="px-5 py-4">{formatCurrency(product.price)}</td>
                  <td className="px-5 py-4">#{formatNumber(product.salesRank)}</td>
                  <td className="px-5 py-4">{formatNumber(product.boughtPastMonth)}</td>
                  <td className="px-5 py-4">{new Date(product.lastUpdated).toLocaleString()}</td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                        {product.rankDelta < 0 ? (
                          <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-rose-600" />
                        )}
                        Rank {product.rankDelta}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1">
                        {product.priceDelta >= 0 ? (
                          <ArrowUpRight className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4 text-rose-600" />
                        )}
                        Price {product.priceDelta >= 0 ? "+" : ""}
                        {product.priceDelta.toFixed(2)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
