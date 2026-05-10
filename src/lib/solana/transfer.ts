// src/lib/solana/transfer.ts
import { PublicKey, Transaction, SystemProgram, sendAndConfirmTransaction } from "@solana/web3.js";
import { getConnection } from "./connection";
import { getTreasuryKeypair } from "./treasury";

// Belirtilen cüzdana SOL gönderir
export const transferSOL = async (recipientAddress: string, amountSOL: number): Promise<string> => {
  try {
    const connection = getConnection();
    const fromKeypair = getTreasuryKeypair();
    const toPublicKey = new PublicKey(recipientAddress);

    const lamports = amountSOL * 1e9; // 1 SOL = 1,000,000,000 Lamports

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: fromKeypair.publicKey,
        toPubkey: toPublicKey,
        lamports,
      })
    );

    const signature = await sendAndConfirmTransaction(connection, transaction, [fromKeypair]);
    return signature;
  } catch (error) {
    console.error("Transfer error:", error);
    throw error;
  }
};
