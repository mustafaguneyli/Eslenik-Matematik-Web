"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function NetProgressChart({
  data,
}: {
  data: Array<{ label: string; value: number }>;
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="netFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1f67ff" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#1f67ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" />
          <XAxis dataKey="label" tick={{ fill: "#6b7b94", fontSize: 12 }} />
          <YAxis tick={{ fill: "#6b7b94", fontSize: 12 }} />
          <Tooltip />
          <Area type="monotone" dataKey="value" stroke="#1f67ff" strokeWidth={3} fill="url(#netFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
