interface ErrorStateProps {
  message: string;
}

export default function ErrorState({ message }: ErrorStateProps) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6"
      style={{ background: "var(--bg)" }}>
      <div className="text-center">
        <p className="text-5xl mb-4">⚠</p>
        <h2 className="text-xl font-bold mb-2" style={{ fontFamily: "Syne" }}>
          Erreur
        </h2>
        <p className="font-mono text-sm mb-6" style={{ color: "var(--muted)" }}>
          {message}
        </p>
        
        <a  href="/"
          className="px-6 py-3 rounded-xl font-bold text-sm"
          style={{ background: "var(--accent)", color: "#0a0a0f", fontFamily: "Syne" }}
        >
          Retour
        </a>
      </div>
    </main>
  );
}