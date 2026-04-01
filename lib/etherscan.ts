const BASE_URL = "https://api.etherscan.io/v2/api";
const API_KEY = process.env.ETHERSCAN_API_KEY;
const CHAIN_ID = 1;

export async function getBalance(address: string): Promise<string> {
  try {
    const res = await fetch(
      `${BASE_URL}?chainid=${CHAIN_ID}&module=account&action=balance&address=${address}&tag=latest&apikey=${API_KEY}`
    );
    const data = await res.json();
    if (data.status !== "1") return "0";
    return data.result;
  } catch {
    return "0";
  }
}

export async function getTransactions(address: string) {
  try {
    const res = await fetch(
      `${BASE_URL}?chainid=${CHAIN_ID}&module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&page=1&offset=20&sort=desc&apikey=${API_KEY}`
    );
    const data = await res.json();
    if (data.status !== "1") return [];
    return data.result;
  } catch {
    return [];
  }
}

export async function getTokens(address: string) {
  try {
    const res = await fetch(
      `${BASE_URL}?chainid=${CHAIN_ID}&module=account&action=tokentx&address=${address}&page=1&offset=100&sort=desc&apikey=${API_KEY}`
    );
    const data = await res.json();
    if (data.status !== "1") return [];

    const seen = new Set();
    return data.result.filter((tx: any) => {
      if (seen.has(tx.contractAddress)) return false;
      seen.add(tx.contractAddress);
      return true;
    });
  } catch {
    return [];
  }
}

export async function getGasPrice(): Promise<string> {
  try {
    const res = await fetch(
      `${BASE_URL}?chainid=${CHAIN_ID}&module=gastracker&action=gasoracle&apikey=${API_KEY}`
    );
    const data = await res.json();
    if (data.status !== "1") return "0";
    return data.result.ProposeGasPrice;
  } catch {
    return "0";
  }
}

export async function getLastBlock(): Promise<string> {
  try {
    const res = await fetch(
      `${BASE_URL}?chainid=${CHAIN_ID}&module=proxy&action=eth_blockNumber&apikey=${API_KEY}`
    );
    const data = await res.json();
    return parseInt(data.result, 16).toString();
  } catch {
    return "0";
  }
}