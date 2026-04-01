import { NextRequest, NextResponse } from "next/server";
import {
  getBalance,
  getTransactions,
  getTokens,
  getGasPrice,
  getLastBlock,
} from "@/lib/etherscan";
import { getEthPrice } from "@/lib/coingecko";
import { weiToEth, isValidAddress } from "@/lib/formatters";

// Pause entre les appels
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ address: string }> }
) {
  const { address } = await params;

  if (!isValidAddress(address)) {
    return NextResponse.json(
      { error: "Adresse Ethereum invalide" },
      { status: 400 }
    );
  }

  try {
    // Appels séquentiels avec 250ms entre chaque
    const balanceWei = await getBalance(address);
    await delay(250);

    const transactions = await getTransactions(address);
    await delay(250);

    const tokens = await getTokens(address);
    await delay(250);

    const gasPrice = await getGasPrice();
    await delay(250);

    const lastBlock = await getLastBlock();

    // CoinGecko est une API différente, pas de limite partagée
    const ethPrice = await getEthPrice();

    const balanceEth = weiToEth(balanceWei);
    const balanceUsd = (parseFloat(balanceEth) * ethPrice).toFixed(2);

    const totalGasWei = transactions.reduce((acc: number, tx: any) => {
      return acc + parseInt(tx.gasUsed || "0") * parseInt(tx.gasPrice || "0");
    }, 0);

    const firstSeen = transactions.length
      ? transactions[transactions.length - 1].timeStamp
      : null;
    const lastActive = transactions.length
      ? transactions[0].timeStamp
      : null;

    return NextResponse.json({
      wallet: {
        address,
        balance: balanceEth,
        balanceUsd,
        txCount: transactions.length,
        firstSeen,
        lastActive,
        totalGasSpent: weiToEth(totalGasWei.toString()),
      },
      transactions,
      tokens,
      network: {
        gasPrice,
        ethPrice: ethPrice.toString(),
        lastBlock,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Erreur serveur" },
      { status: 500 }
    );
  }
}