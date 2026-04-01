# ChainPulse 

Dashboard on-chain analytics pour Ethereum — analyse n'importe quelle adresse wallet en temps réel.

## Features

- Balance ETH + valeur USD en temps réel
- Historique des 20 dernières transactions
- Liste des tokens ERC-20 détenus
- Graphique d'activité sur 14 jours
- Répartition du portfolio (Pie Chart)
- Wallet Score (0-100) basé sur l'activité
- Détection du profil wallet (Whale, Trader, Holder...)
- Gas price actuel + prix ETH live
- Refresh automatique toutes les 30s

## Stack

- **Frontend** : Next.js 15, Tailwind CSS, Recharts
- **APIs** : Etherscan V2, CoinGecko
- **Langage** : TypeScript

## Setup

1. Clone le repo
2. Installe les dépendances :
   npm install
3. Crée un fichier .env.local :
   ETHERSCAN_API_KEY=ta_clé_ici
4. Lance le serveur :
   npm run dev

## Demo

Teste avec l'adresse de Vitalik Buterin :
0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045