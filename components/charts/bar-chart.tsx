"use client";

import {
  Bar,
  BarChart as RBarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";

type Series = { key: string; color: string; name?: string };

export function BarChart({
  data,
  series,
  height = 280,
  layout = "horizontal",
  stacked = false,
  cellColors,
  radius = 6,
}: {
  data: any[];
  series: Series[];
  height?: number;
  layout?: "horizontal" | "vertical";
  stacked?: boolean;
  cellColors?: string[];
  radius?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RBarChart
        data={data}
        layout={layout}
        margin={{ top: 10, right: 16, left: layout === "vertical" ? 60 : -10, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={layout === "vertical"} horizontal={layout === "horizontal"} />
        {layout === "horizontal" ? (
          <>
            <XAxis
              dataKey="name"
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
          </>
        ) : (
          <>
            <XAxis
              type="number"
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              dataKey="name"
              type="category"
              stroke="hsl(var(--muted-foreground))"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
          </>
        )}
        <Tooltip
          cursor={{ fill: "hsl(var(--muted))", opacity: 0.5 }}
          contentStyle={{
            background: "hsl(var(--popover))",
            border: "1px solid hsl(var(--border))",
            borderRadius: 8,
            fontSize: 12,
            boxShadow: "0 8px 24px -6px rgba(0,0,0,0.12)",
          }}
        />
        {series.map((s, idx) => (
          <Bar
            key={s.key}
            dataKey={s.key}
            name={s.name ?? s.key}
            fill={s.color}
            stackId={stacked ? "stack" : undefined}
            radius={
              stacked
                ? idx === series.length - 1
                  ? [radius, radius, 0, 0]
                  : 0
                : radius
            }
            maxBarSize={36}
          >
            {cellColors &&
              data.map((_, i) => (
                <Cell key={i} fill={cellColors[i % cellColors.length]} />
              ))}
          </Bar>
        ))}
      </RBarChart>
    </ResponsiveContainer>
  );
}
