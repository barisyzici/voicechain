// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { WalletProvider } from "@/providers/WalletProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VoiceChain - Earn Crypto by Training AI Voices",
  description: "Listen to AI voices, label their emotions, and earn SOL on Solana Devnet.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-gray-950 text-white min-h-screen selection:bg-purple-500/30`}>
        <WalletProvider>
          {children}
        </WalletProvider>
      </body>
    </html>
  );
}
