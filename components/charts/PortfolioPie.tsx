"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { PieSlice } from "@/lib/analytics";

interface PortfolioPieProps {
  data: PieSlice[];
}

export default function PortfolioPie({ data }: PortfolioPieProps) {
  if (!data.length)
    return (
      <p className="text-center py-8 font-mono text-sm"
        style={{ color: "var(--muted)" }}>
        Aucune donnée portfolio
      </p>
    );

  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={55}
          outerRadius={80}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "#111118",
            border: "1px solid #1e1e2e",
            borderRadius: 8,
            fontFamily: "JetBrains Mono",
            fontSize: 12,
          }}
          itemStyle={{ color: "#f1f5f9" }}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          wrapperStyle={{
            fontFamily: "JetBrains Mono",
            fontSize: 11,
            color: "#6b7280",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}