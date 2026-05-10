// src/utils/formatSOL.ts
// SOL miktarını 4 ondalıklı şekilde formatlar
export const formatSOL = (amount: number): string => {
  return `${amount.toFixed(4)} SOL`;
};
