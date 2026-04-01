"use client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Transaction } from "@/types";

interface ActivityChartProps {
  transactions: Transaction[];
}

export default function ActivityChart({ transactions }: ActivityChartProps) {
  // Grouper les tx par jour sur les 14 derniers jours
  const data = Array.from({ length: 14 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (13 - i));
    const dayStr = date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
    });
    const dayTs = Math.floor(date.getTime() / 1000);

    const txCount = transactions.filter((tx) => {
      const ts = parseInt(tx.timeStamp);
      return ts >= dayTs && ts < dayTs + 86400;
    }).length;

    return { day: dayStr, tx: txCount };
  });

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="txGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#00ff9d" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#00ff9d" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="day"
          tick={{ fill: "#6b7280", fontSize: 10, fontFamily: "JetBrains Mono" }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#6b7280", fontSize: 10, fontFamily: "JetBrains Mono" }}
          axisLine={false}
          tickLine={false}
          allowDecimals={false}
        />
        <Tooltip
          contentStyle={{
            background: "#111118",
            border: "1px solid #1e1e2e",
            borderRadius: 8,
            fontFamily: "JetBrains Mono",
            fontSize: 12,
          }}
          labelStyle={{ color: "#6b7280" }}
          itemStyle={{ color: "#00ff9d" }}
        />
        <Area
          type="monotone"
          dataKey="tx"
          stroke="#00ff9d"
          strokeWidth={2}
          fill="url(#txGradient)"
          name="Transactions"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}