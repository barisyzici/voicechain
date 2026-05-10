// src/types/reward.ts
// Ödül ve bakiye işlemleri için temel model
export interface Reward {
  amount: number;
  txSignature: string;
  timestamp: number;
}
