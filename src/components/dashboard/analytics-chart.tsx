"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { DailyCheckInSummary } from "@/lib/analytics";

const STATUS_COLORS: Record<string, string> = {
  success: "var(--chart-1)",
  struggle: "var(--chart-2)",
  relapse: "var(--chart-3)",
  none: "var(--muted)",
};

interface AnalyticsChartProps {
  data: DailyCheckInSummary[];
}

export function AnalyticsChart({ data }: AnalyticsChartProps) {
  const chartData = data.map((d) => ({
    ...d,
    value: d.status ? 1 : 0,
    fill: d.status ? STATUS_COLORS[d.status] : STATUS_COLORS.none,
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis hide domain={[0, 1]} />
        <Tooltip
          content={({ active, payload }) => {
            if (!active || !payload?.[0]) return null;
            const item = payload[0].payload as DailyCheckInSummary;
            const statusLabel =
              item.status === "success"
                ? "Stayed strong"
                : item.status === "struggle"
                  ? "Tough moment"
                  : item.status === "relapse"
                    ? "Learning day"
                    : "No check-in";
            return (
              <div className="rounded-lg border bg-card px-3 py-2 text-sm shadow-sm">
                <p className="font-medium">{item.label}</p>
                <p className="text-muted-foreground">{statusLabel}</p>
              </div>
            );
          }}
        />
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell key={index} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
