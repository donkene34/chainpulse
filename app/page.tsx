"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { isValidAddress } from "@/lib/formatters";

export default function Home() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSearch = () => {
    if (!isValidAddress(input)) {
      setError("Adresse Ethereum invalide");
      return;
    }
    setError("");
    router.push(`/wallet/${input}`);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4"
      style={{ background: "var(--bg)" }}>

      {/* Glow background */}
      <div className="absolute w-[500px] h-[500px] rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "var(--accent)", top: "30%", left: "50%", transform: "translate(-50%,-50%)" }}
      />

      {/* Logo */}
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-black mb-2"
          style={{ fontFamily: "Syne", color: "var(--accent)" }}>
          ChainPulse
        </h1>
        <p className="font-mono text-sm" style={{ color: "var(--muted)" }}>
          On-chain analytics — Ethereum
        </p>
      </div>

      {/* Search bar */}
      <div className="w-full max-w-xl flex flex-col gap-3">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="0x... adresse wallet Ethereum"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="flex-1 px-4 py-3 rounded-xl font-mono text-sm outline-none transition-all"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              color: "#f1f5f9",
            }}
          />
          <button
            onClick={handleSearch}
            className="px-6 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 active:scale-95"
            style={{
              background: "var(--accent)",
              color: "#0a0a0f",
              fontFamily: "Syne",
            }}
          >
            Analyser
          </button>
        </div>

        {error && (
          <p className="font-mono text-xs text-center"
            style={{ color: "var(--danger)" }}>
            ⚠ {error}
          </p>
        )}

        {/* Quick test */}
        <p className="text-xs text-center" style={{ color: "var(--muted)" }}>
          Tester avec{" "}
          <button
            onClick={() => setInput("0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045")}
            className="hover:underline"
            style={{ color: "var(--accent)" }}
          >
            Vitalik.eth
          </button>
        </p>
      </div>
    </main>
  );
}