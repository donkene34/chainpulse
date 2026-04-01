interface WalletScoreProps {
  score: number;
  profile: string;
}

export default function WalletScore({ score, profile }: WalletScoreProps) {
  const color =
    score >= 75 ? "#00ff9d" :
    score >= 50 ? "#f59e0b" :
    score >= 25 ? "#06b6d4" : "#ef4444";

  const label =
    score >= 75 ? "Excellent" :
    score >= 50 ? "Bon" :
    score >= 25 ? "Moyen" : "Faible";

  // Cercle SVG
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;

  return (
    <div
      className="rounded-2xl p-5 flex flex-col items-center justify-center gap-4"
      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
    >
      <h2 className="font-bold text-sm w-full" style={{ fontFamily: "Syne" }}>
        Wallet Score
      </h2>

      {/* Cercle de score */}
      <div className="relative flex items-center justify-center">
        <svg width="100" height="100" className="-rotate-90">
          {/* Track */}
          <circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke="var(--border)"
            strokeWidth="8"
          />
          {/* Progress */}
          <circle
            cx="50" cy="50" r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1s ease" }}
          />
        </svg>
        <div className="absolute text-center">
          <p className="text-2xl font-black" style={{ color, fontFamily: "Syne" }}>
            {score}
          </p>
          <p className="text-xs" style={{ color: "var(--muted)" }}>{label}</p>
        </div>
      </div>

      {/* Profile */}
      <div
        className="w-full text-center py-2 px-4 rounded-xl font-mono text-sm"
        style={{ background: color + "15", color }}
      >
        {profile}
      </div>
    </div>
  );
}