"use client";

import { useMemo, useState } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils/format";

export function ProfitCalculator({ monthlySales = 600 }: { monthlySales?: number | null }) {
  const [sellingPrice, setSellingPrice] = useState("29.99");
  const [landedCost, setLandedCost] = useState("8.25");
  const [shippingCost, setShippingCost] = useState("2.40");
  const [amazonFee, setAmazonFee] = useState("7.80");
  const [adCost, setAdCost] = useState("12");

  const metrics = useMemo(() => {
    const price = Number(sellingPrice) || 0;
    const cost = Number(landedCost) || 0;
    const shipping = Number(shippingCost) || 0;
    const fee = Number(amazonFee) || 0;
    const adPercent = (Number(adCost) || 0) / 100;
    const adSpend = price * adPercent;
    const netProfitPerUnit = price - cost - shipping - fee - adSpend;
    const profitMargin = price > 0 ? (netProfitPerUnit / price) * 100 : 0;
    const estimatedMonthlyProfit = netProfitPerUnit * (monthlySales ?? 0);
    const breakEvenAcos = price > 0 ? ((price - cost - shipping - fee) / price) * 100 : 0;

    return {
      netProfitPerUnit,
      profitMargin,
      estimatedMonthlyProfit,
      breakEvenAcos,
    };
  }, [adCost, amazonFee, landedCost, monthlySales, sellingPrice, shippingCost]);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
      <Card>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <CalculatorField label="Selling price" value={sellingPrice} onChange={setSellingPrice} />
          <CalculatorField label="Landed cost" value={landedCost} onChange={setLandedCost} />
          <CalculatorField label="Shipping cost" value={shippingCost} onChange={setShippingCost} />
          <CalculatorField label="Amazon fee est." value={amazonFee} onChange={setAmazonFee} />
          <CalculatorField label="Ad cost %" value={adCost} onChange={setAdCost} />
        </CardContent>
      </Card>
      <Card className="bg-gradient-to-br from-ink via-navy to-slateRich text-white">
        <CardContent className="space-y-4">
          <ResultRow label="Net profit / unit" value={formatCurrency(metrics.netProfitPerUnit)} />
          <ResultRow label="Profit margin" value={`${metrics.profitMargin.toFixed(1)}%`} />
          <ResultRow label="Monthly profit" value={formatCurrency(metrics.estimatedMonthlyProfit)} />
          <ResultRow label="Break-even ACOS" value={`${metrics.breakEvenAcos.toFixed(1)}%`} />
        </CardContent>
      </Card>
    </div>
  );
}

function CalculatorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-600">{label}</span>
      <input
        className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-white/10 px-4 py-4">
      <p className="text-sm text-slate-300">{label}</p>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}
