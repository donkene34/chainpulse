import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChainPulse — On-chain Analytics",
  description: "Analyse n'importe quelle adresse Ethereum en temps réel",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        style={{ background: "#0a0a0f", color: "#f1f5f9", minHeight: "100vh" }}
      >
        {children}
      </body>
    </html>
  );
}