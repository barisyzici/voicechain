// src/lib/solana/connection.ts
import { Connection, clusterApiUrl } from "@solana/web3.js";

// Devnet bağlantısını başlatır
export const getConnection = (): Connection => {
  const network = process.env.NEXT_PUBLIC_SOLANA_NETWORK || 'devnet';
  const endpoint = clusterApiUrl(network as any);
  return new Connection(endpoint, "confirmed");
};
