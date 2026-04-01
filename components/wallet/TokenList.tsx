import { Token } from "@/types";

interface TokenListProps {
  tokens: Token[];
}

const TOKEN_COLORS: Record<string, string> = {
  USDC: "#2775ca",
  USDT: "#26a17b",
  LINK: "#2a5ada",
  UNI: "#ff007a",
  AAVE: "#b6509e",
  WETH: "#627eea",
};

export default function TokenList({ tokens }: TokenListProps) {
  if (!tokens.length)
    return (
      <p className="text-center py-8 font-mono text-sm"
        style={{ color: "var(--muted)" }}>
        Aucun token ERC-20 trouvé
      </p>
    );

  return (
    <div className="flex flex-col gap-2">
      {tokens.slice(0, 8).map((token) => {
        const color = TOKEN_COLORS[token.tokenSymbol ] || "var(--accent)";
        const balance = (
          parseInt(token.value || "0") / Math.pow(10, parseInt(token.tokenDecimal || "18"))
        ).toFixed(4);

        return (
          <div
            key={token.contractAddress}
            className="flex items-center justify-between p-3 rounded-xl transition-colors hover:bg-white/5"
            style={{ border: "1px solid var(--border)" }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: color + "25", color }}
              >
                {token.tokenSymbol?.slice(0, 2)}
              </div>
              <div>
                <p className="text-sm font-semibold">{token.tokenSymbol}</p>
                <p className="text-xs" style={{ color: "var(--muted)" }}>
                  {token.tokenName}
                </p>
              </div>
            </div>
            <p className="font-mono text-sm">{balance}</p>
          </div>
        );
      })}
    </div>
  );
}