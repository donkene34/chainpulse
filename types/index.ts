// Wallet
export interface WalletData {
  address: string;
  balance: string;        // en ETH
  balanceUsd: string;     // en USD
  txCount: number;
  firstSeen: string;
  lastActive: string;
  totalGasSpent: string;
}

// Transaction
export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;          // en ETH
  gasUsed: string;
  timeStamp: string;
  isError: string;
  functionName: string;
}

// Token ERC-20
export interface Token {
  blockNumber: string;
  timeStamp: string;
  hash: string;
  from: string;
  to: string;
  contractAddress: string;
  value: string;           // montant en wei
  tokenName: string;
  tokenSymbol: string;
  tokenDecimal: string;
  gasUsed: string;
  gasPrice: string;
}

// Network
export interface NetworkStats {
  gasPrice: string;       // en Gwei
  ethPrice: string;       // en USD
  lastBlock: string;
}

// Réponse API agrégée
export interface WalletResponse {
  wallet: WalletData;
  transactions: Transaction[];
  tokens: Token[];
  network: NetworkStats;
}