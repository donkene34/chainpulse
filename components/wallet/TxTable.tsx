import Badge from "@/components/ui/Badge";
import { shortAddress, timeAgo, weiToEth } from "@/lib/formatters";
import { Transaction } from "@/types";

interface TxTableProps {
  transactions: Transaction[];
  walletAddress: string;
}

export default function TxTable({ transactions, walletAddress }: TxTableProps) {
  if (!transactions.length)
    return (
      <p className="text-center py-8 font-mono text-sm"
        style={{ color: "var(--muted)" }}>
        Aucune transaction trouvée
      </p>
    );

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr style={{ borderBottom: "1px solid var(--border)" }}>
            {["Hash", "Type", "De", "Vers", "Valeur", "Age", "Statut"].map((h) => (
              <th
                key={h}
                className="text-left py-3 px-4 font-mono text-xs"
                style={{ color: "var(--muted)" }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {transactions.map((tx) => {
            const isOut = tx.from.toLowerCase() === walletAddress.toLowerCase();
            const valueEth = weiToEth(tx.value);
            const fnName = tx.functionName?.split("(")?.[0] || "Transfer";

            return (
              <tr
                key={tx.hash}
                className="transition-colors hover:bg-white/5"
                style={{ borderBottom: "1px solid var(--border)" }}
              >
                <td className="py-3 px-4">
                  <a href={`https://etherscan.io/tx/${tx.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs hover:underline"
                    style={{ color: "var(--accent)" }}
                  >
                    {shortAddress(tx.hash)}
                  </a>
                </td>
                <td className="py-3 px-4 font-mono text-xs capitalize">
                  {fnName}
                </td>
                <td className="py-3 px-4 font-mono text-xs">
                  {shortAddress(tx.from)}
                </td>
                <td className="py-3 px-4 font-mono text-xs">
                  {shortAddress(tx.to)}
                </td>
                <td className="py-3 px-4 font-mono text-xs">
                  <span style={{ color: isOut ? "#ef4444" : "#22c55e" }}>
                    {isOut ? "-" : "+"}{valueEth} ETH
                  </span>
                </td>
                <td className="py-3 px-4 font-mono text-xs"
                  style={{ color: "var(--muted)" }}>
                  {timeAgo(tx.timeStamp)}
                </td>
                <td className="py-3 px-4">
                  <Badge
                    label={tx.isError === "0" ? "OK" : "FAIL"}
                    type={tx.isError === "0" ? "success" : "danger"}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}