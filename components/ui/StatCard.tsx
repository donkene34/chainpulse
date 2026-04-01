interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: string;
  accent?: string;
}

export default function StatCard({
  label,
  value,
  sub,
  icon,
  accent = "#00ff9d",
}: StatCardProps) {
  return (
    <div
      className="rounded-2xl p-5 border transition-all duration-300 hover:scale-[1.02]"
      style={{
        background: "rgba(255,255,255,0.03)",
        borderColor: "var(--border)",
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-2xl">{icon}</span>
        <span
          className="text-xs px-2 py-1 rounded-full font-mono"
          style={{ background: accent + "20", color: accent }}
        >
          LIVE
        </span>
      </div>
      <p className="text-sm mb-1" style={{ color: "var(--muted)" }}>
        {label}
      </p>
      <p className="text-2xl font-bold" style={{ fontFamily: "Syne" }}>
        {value}
      </p>
      {sub && (
        <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
          {sub}
        </p>
      )}
    </div>
  );
}