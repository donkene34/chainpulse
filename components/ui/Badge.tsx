interface BadgeProps {
  label: string;
  type?: "success" | "danger" | "warning" | "default";
}

const colors = {
  success: { bg: "#22c55e20", text: "#22c55e" },
  danger: { bg: "#ef444420", text: "#ef4444" },
  warning: { bg: "#f59e0b20", text: "#f59e0b" },
  default: { bg: "#ffffff15", text: "#94a3b8" },
};

export default function Badge({ label, type = "default" }: BadgeProps) {
  const color = colors[type];
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full font-mono"
      style={{ background: color.bg, color: color.text }}
    >
      {label}
    </span>
  );
}