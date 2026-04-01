// CoinGecko — pas besoin de clé API pour le plan gratuit
export async function getEthPrice(): Promise<number> {
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd",
      { next: { revalidate: 60 } } // cache 60 secondes
    );
    const data = await res.json();
    return data.ethereum.usd;
  } catch {
    return 0;
  }
}