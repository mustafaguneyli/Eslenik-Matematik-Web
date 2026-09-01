"use client";

import {
  Bar,
  BarChart,
  Cell,
  Label,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PALETTE = [
  { fill: "#2563eb", soft: "#dbeafe" },
  { fill: "#7c3aed", soft: "#ede9fe" },
  { fill: "#0f766e", soft: "#ccfbf1" },
  { fill: "#d97706", soft: "#ffedd5" },
  { fill: "#dc2626", soft: "#fee2e2" },
  { fill: "#0891b2", soft: "#cffafe" },
  { fill: "#4f46e5", soft: "#e0e7ff" },
  { fill: "#be185d", soft: "#fce7f3" },
];

type ChartItem = { label: string; value: number; percentage: number };

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload: ChartItem }>;
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-3 shadow-[var(--shadow-soft)]">
      <p className="text-sm font-semibold text-[var(--foreground)]">{item.label}</p>
      <p className="mt-1 text-xs text-[var(--muted)]">
        <span className="font-semibold text-[var(--foreground)]">{item.value} soru</span>
        {" · "}
        %{item.percentage}
      </p>
    </div>
  );
}

function DonutChart({ data, total }: { data: ChartItem[]; total: number }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
      <div className="relative mx-auto h-64 w-full max-w-[280px]">
        <ResponsiveContainer>
          <PieChart>
            <defs>
              {PALETTE.map((color, index) => (
                <linearGradient key={color.fill} id={`slice-${index}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={color.fill} stopOpacity={1} />
                  <stop offset="100%" stopColor={color.fill} stopOpacity={0.72} />
                </linearGradient>
              ))}
            </defs>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              innerRadius={68}
              outerRadius={98}
              paddingAngle={3}
              stroke="var(--card)"
              strokeWidth={3}
            >
              {data.map((entry, index) => (
                <Cell key={entry.label} fill={`url(#slice-${index % PALETTE.length})`} />
              ))}
              <Label
                content={({ viewBox }) => {
                  if (!viewBox || !("cx" in viewBox) || !("cy" in viewBox)) return null;
                  const cx = viewBox.cx ?? 0;
                  const cy = viewBox.cy ?? 0;
                  return (
                    <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                      <tspan x={cx} y={cy - 6} fill="#71717a" fontSize={11}>
                        Toplam
                      </tspan>
                      <tspan x={cx} y={cy + 16} fill="#09090b" fontSize={22} fontWeight={700}>
                        {total}
                      </tspan>
                    </text>
                  );
                }}
              />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {data.map((item, index) => {
          const color = PALETTE[index % PALETTE.length];
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-[20px] border border-[var(--border)] bg-[var(--surface)] px-4 py-3"
            >
              <span className="h-3 w-3 shrink-0 rounded-full" style={{ backgroundColor: color.fill }} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[var(--foreground)]">{item.label}</p>
                <p className="text-xs text-[var(--muted)]">
                  {item.value} soru · %{item.percentage}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TopicBarChart({ data }: { data: ChartItem[] }) {
  const chartHeight = Math.max(280, data.length * 54);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[linear-gradient(180deg,rgba(37,99,235,0.04),transparent)] p-4">
        <div style={{ height: chartHeight }} className="w-full">
          <ResponsiveContainer>
            <BarChart data={data} layout="vertical" margin={{ left: 4, right: 24, top: 8, bottom: 8 }}>
              <defs>
                {PALETTE.map((color, index) => (
                  <linearGradient key={color.fill} id={`bar-${index}`} x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={color.fill} stopOpacity={0.95} />
                    <stop offset="100%" stopColor={color.fill} stopOpacity={0.55} />
                  </linearGradient>
                ))}
              </defs>
              <XAxis type="number" hide domain={[0, "dataMax + 2"]} />
              <YAxis
                type="category"
                dataKey="label"
                width={118}
                tick={{ fill: "var(--foreground)", fontSize: 13, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(37, 99, 235, 0.06)" }} />
              <Bar dataKey="value" radius={[0, 14, 14, 0]} barSize={22} background={{ fill: "var(--surface)", radius: 14 }}>
                {data.map((entry, index) => (
                  <Cell key={entry.label} fill={`url(#bar-${index % PALETTE.length})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-2">
        {data.map((item, index) => {
          const color = PALETTE[index % PALETTE.length];
          return (
            <div key={item.label} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
              <div>
                <div className="mb-1 flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-[var(--foreground)]">{item.label}</span>
                  <span className="text-[var(--muted)]">{item.value} soru</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-[var(--surface)]">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.max(item.percentage, 4)}%`,
                      background: `linear-gradient(90deg, ${color.fill}, ${color.fill}88)`,
                    }}
                  />
                </div>
              </div>
              <span
                className="rounded-full px-2.5 py-1 text-xs font-semibold"
                style={{ backgroundColor: color.soft, color: color.fill }}
              >
                %{item.percentage}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DistributionChart({
  data,
  total,
  variant = "bars",
}: {
  data: ChartItem[];
  total: number;
  variant?: "donut" | "bars";
}) {
  if (!data.length) {
    return (
      <div className="flex h-72 items-center justify-center rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--muted)]">
        Bu sınav için henüz dağılım eklenmemiş.
      </div>
    );
  }

  if (variant === "donut") {
    return <DonutChart data={data} total={total} />;
  }

  return <TopicBarChart data={data} />;
}
