export default function Loader() {
  return (
    <main className="min-h-screen px-4 py-8 max-w-6xl mx-auto"
      style={{ background: "var(--bg)" }}>

      {/* Header skeleton */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <div className="h-8 w-40 rounded-xl animate-pulse"
            style={{ background: "var(--surface)" }} />
          <div className="h-4 w-64 rounded-xl animate-pulse"
            style={{ background: "var(--surface)" }} />
        </div>
        <div className="h-8 w-32 rounded-xl animate-pulse"
          style={{ background: "var(--surface)" }} />
      </div>

      {/* Stat cards skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 rounded-2xl animate-pulse"
            style={{ background: "var(--surface)" }} />
        ))}
      </div>

      {/* Middle row skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-64 rounded-2xl animate-pulse"
            style={{ background: "var(--surface)" }} />
        ))}
      </div>

      {/* Chart skeleton */}
      <div className="h-48 rounded-2xl animate-pulse mb-6"
        style={{ background: "var(--surface)" }} />

      {/* Table skeleton */}
      <div className="h-64 rounded-2xl animate-pulse"
        style={{ background: "var(--surface)" }} />
    </main>
  );
}