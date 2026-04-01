import { Transaction, Token } from "@/types";

// ─── Wallet Score ─────────────────────────────────────────────────────────────
export function computeWalletScore(
  transactions: Transaction[],
  tokens: Token[],
  balanceEth: string,
  firstSeen: string | null
): number {
  let score = 0;

  // Activité transactions (max 30 pts)
  const txCount = transactions.length;
  if (txCount >= 20) score += 30;
  else if (txCount >= 10) score += 20;
  else if (txCount >= 5) score += 10;
  else score += txCount * 2;

  // Diversité tokens (max 20 pts)
  const tokenCount = tokens.length;
  if (tokenCount >= 8) score += 20;
  else if (tokenCount >= 4) score += 15;
  else if (tokenCount >= 1) score += 10;

  // Balance ETH (max 25 pts)
  const balance = parseFloat(balanceEth);
  if (balance >= 10) score += 25;
  else if (balance >= 1) score += 20;
  else if (balance >= 0.1) score += 10;
  else if (balance > 0) score += 5;

  // Ancienneté du wallet (max 25 pts)
  if (firstSeen) {
    const ageMs = Date.now() - parseInt(firstSeen) * 1000;
    const ageDays = ageMs / (1000 * 60 * 60 * 24);
    if (ageDays >= 365 * 2) score += 25;
    else if (ageDays >= 365) score += 20;
    else if (ageDays >= 180) score += 15;
    else if (ageDays >= 30) score += 10;
    else score += 5;
  }

  return Math.min(score, 100);
}

// ─── Wallet Type ──────────────────────────────────────────────────────────────
export type WalletProfile =
  | "🐋 Whale"
  | "⚡ Trader"
  | "💎 Holder"
  | "🌾 DeFi User"
  | "🎨 NFT Collector"
  | "👤 Casual";

export function detectWalletType(
  transactions: Transaction[],
  tokens: Token[],
  balanceEth: string
): WalletProfile {
  const balance = parseFloat(balanceEth);
  const txCount = transactions.length;
  const tokenCount = tokens.length;

  // Whale : grosse balance
  if (balance >= 100) return "🐋 Whale";

  // Trader : beaucoup de tx, peu de temps entre elles
  if (txCount >= 15) return "⚡ Trader";

  // DeFi User : beaucoup de tokens différents
  if (tokenCount >= 6) return "🌾 DeFi User";

  // Holder : bonne balance, peu de tx
  if (balance >= 1 && txCount <= 5) return "💎 Holder";

  // NFT Collector : tx avec functionName mint/transfer
  const nftTx = transactions.filter((tx) =>
    tx.functionName?.toLowerCase().includes("mint") ||
    tx.functionName?.toLowerCase().includes("safe")
  );
  if (nftTx.length >= 2) return "🎨 NFT Collector";

  return "👤 Casual";
}

// ─── Données Pie Chart ────────────────────────────────────────────────────────
export interface PieSlice {
  name: string;
  value: number;
  color: string;
}

const COLORS = [
  "#00ff9d", "#7c3aed", "#06b6d4",
  "#f59e0b", "#ef4444", "#22c55e",
  "#ec4899", "#8b5cf6",
];

export function buildPortfolioPie(
  tokens: Token[],
  balanceEth: string,
  ethPrice: number
): PieSlice[] {
  const slices: PieSlice[] = [];

  // ETH natif
  const ethUsd = parseFloat(balanceEth) * ethPrice;
  if (ethUsd > 0) {
    slices.push({ name: "ETH", value: parseFloat(ethUsd.toFixed(2)), color: "#627eea" });
  }

  // Tokens ERC-20
  tokens.slice(0, 6).forEach((token, i) => {
    const balance =
      parseInt(token.value || "0") /
      Math.pow(10, parseInt(token.tokenDecimal || "18"));
    if (balance > 0) {
      slices.push({
        name: token.tokenSymbol,
        value: parseFloat(balance.toFixed(2)),
        color: COLORS[i % COLORS.length],
      });
    }
  });

  return slices;
}