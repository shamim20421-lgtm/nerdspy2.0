"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";

export function RevenueChart({
  monthlyRevenue,
}: {
  monthlyRevenue: number | null;
}) {
  const baseline = monthlyRevenue ?? 0;
  const data = [
    { month: "W1", revenue: baseline * 0.19 },
    { month: "W2", revenue: baseline * 0.24 },
    { month: "W3", revenue: baseline * 0.28 },
    { month: "W4", revenue: baseline * 0.29 },
  ];

  return (
    <div className="h-[240px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="revenue" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#FF9900" stopOpacity={0.5} />
              <stop offset="100%" stopColor="#FF9900" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" />
          <XAxis dataKey="month" stroke="#64748B" />
          <Tooltip />
          <Area type="monotone" dataKey="revenue" stroke="#FF9900" fill="url(#revenue)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
