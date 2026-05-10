// src/lib/solana/treasury.ts
import { Keypair } from "@solana/web3.js";
import bs58 from "bs58";

// Hazine (Treasury) cüzdanını private key'den oluşturur
export const getTreasuryKeypair = (): Keypair => {
  const privateKeyString = process.env.TREASURY_PRIVATE_KEY;
  if (!privateKeyString || privateKeyString === "BURAYA_DEVNET_PRIVATE_KEY_GELECEK") {
    throw new Error("Geçerli bir TREASURY_PRIVATE_KEY bulunamadı.");
  }
  
  try {
    const secretKey = bs58.decode(privateKeyString);
    return Keypair.fromSecretKey(secretKey);
  } catch (error) {
    throw new Error("TREASURY_PRIVATE_KEY decode edilemedi. Formatı kontrol edin.");
  }
};
