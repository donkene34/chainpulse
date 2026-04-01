"use client";
import { use } from "react";
import { useWallet } from "@/lib/useWallet";
import StatCard from "@/components/ui/StatCard";
import Loader from "@/components/ui/Loader";
import TxTable from "@/components/wallet/TxTable";
import TokenList from "@/components/wallet/TokenList";
import ActivityChart from "@/components/charts/ActivityChart";
import WalletScore from "@/components/wallet/WalletScore";
import PortfolioPie from "@/components/charts/PortfolioPie";
import { shortAddress, formatDate, formatGwei } from "@/lib/formatters";
import {
  computeWalletScore,
  detectWalletType,
  buildPortfolioPie,
} from "@/lib/analytics";
import ErrorState from "@/components/ui/ErrorState";

export default function WalletPage({
  params,
}: {
  params: Promise<{ address: string }>;
}) {
  const { address } = use(params);
  const { data, loading, error } = useWallet(address);

  if (loading) return <Loader />;

  if (error)
  return <ErrorState message={error} />;
  if (!data) return null;

  const { wallet, transactions, tokens, network } = data;

  // ── Analytics ──────────────────────────────────────────────
  const score = computeWalletScore(
    transactions,
    tokens,
    wallet.balance,
    wallet.firstSeen
  );
  const profile = detectWalletType(transactions, tokens, wallet.balance);
  const pieData = buildPortfolioPie(
    tokens,
    wallet.balance,
    parseFloat(network.ethPrice)
  );

  return (
    <main
      className="min-h-screen px-4 py-8 max-w-6xl mx-auto"
      style={{ background: "var(--bg)" }}
    >
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1
            className="text-3xl font-black mb-1"
            style={{ fontFamily: "Syne", color: "var(--accent)" }}
          >
            ChainPulse
          </h1>
          <p className="font-mono text-sm" style={{ color: "var(--muted)" }}>
            {shortAddress(address)} •{" "}
            {wallet.firstSeen
              ? `Actif depuis ${formatDate(wallet.firstSeen)}`
              : ""}
          </p>
        </div>
        
        <a  href="/"
          className="font-mono text-xs px-4 py-2 rounded-xl transition-colors hover:bg-white/10"
          style={{ border: "1px solid var(--border)", color: "var(--muted)" }}
        >
          ← Nouvelle recherche
        </a>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon="⟠"
          label="Balance ETH"
          value={`${wallet.balance} ETH`}
          sub={`$${wallet.balanceUsd}`}
        />
        <StatCard
          icon="⇄"
          label="Transactions"
          value={wallet.txCount.toString()}
          accent="#7c3aed"
        />
        <StatCard
          icon="⛽"
          label="Gas dépensé"
          value={`${wallet.totalGasSpent} ETH`}
          accent="#f59e0b"
        />
        <StatCard
          icon="📡"
          label="Gas actuel"
          value={`${network.gasPrice} Gwei`}
          accent="#06b6d4"
          sub={`ETH $${parseFloat(network.ethPrice).toLocaleString()}`}
        />
      </div>

      {/* Score + Pie + Tokens */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <WalletScore score={score} profile={profile} />
        <div
          className="rounded-2xl p-5"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          <h2 className="font-bold mb-2" style={{ fontFamily: "Syne" }}>
            Portfolio
          </h2>
          <PortfolioPie data={pieData} />
        </div>
        <div
          className="rounded-2xl p-5"
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
          }}
        >
          <h2 className="font-bold mb-4" style={{ fontFamily: "Syne" }}>
            Tokens ERC-20
          </h2>
          <TokenList tokens={tokens} />
        </div>
      </div>

      {/* Activity Chart */}
      <div
        className="rounded-2xl p-5 mb-6"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        <h2 className="font-bold mb-4" style={{ fontFamily: "Syne" }}>
          Activité — 14 derniers jours
        </h2>
        <ActivityChart transactions={transactions} />
      </div>

      {/* Transactions */}
      <div
        className="rounded-2xl p-5"
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
        }}
      >
        <h2 className="font-bold mb-4" style={{ fontFamily: "Syne" }}>
          Dernières transactions
        </h2>
        <TxTable transactions={transactions} walletAddress={address} />
      </div>
    </main>
  );
}