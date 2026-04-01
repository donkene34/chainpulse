// Adresse courte : 0x742d...3C4
export const shortAddress = (address: string): string =>
  `${address.slice(0, 6)}...${address.slice(-4)}`;

// Wei → ETH avec 4 décimales
export const weiToEth = (wei: string): string =>
  (parseInt(wei) / 1e18).toFixed(4);

// ETH → USD
export const ethToUsd = (eth: string, ethPrice: number): string =>
  (parseFloat(eth) * ethPrice).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

// Timestamp Unix → date lisible
export const formatDate = (timestamp: string): string =>
  new Date(parseInt(timestamp) * 1000).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

// Timestamp → "il y a X heures"
export const timeAgo = (timestamp: string): string => {
  const diff = Date.now() - parseInt(timestamp) * 1000;
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(h / 24);
  if (d > 0) return `${d}j`;
  if (h > 0) return `${h}h`;
  return "< 1h";
};

// Gwei formatter
export const formatGwei = (wei: string): string =>
  (parseInt(wei) / 1e9).toFixed(1) + " Gwei";

// Valider une adresse Ethereum
export const isValidAddress = (address: string): boolean =>
  /^0x[a-fA-F0-9]{40}$/.test(address);