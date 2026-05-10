// src/components/labeling/RewardToast.tsx
"use client";

import React from 'react';
import { Zap } from 'lucide-react';

interface RewardToastProps {
  amount: number;
  txSignature: string;
}

export function RewardToast({ amount, txSignature }: RewardToastProps) {
  const explorerUrl = `https://explorer.solana.com/tx/${txSignature}?cluster=devnet`;

  return (
    <div className="pointer-events-auto flex items-center w-full max-w-sm p-4 rounded-2xl bg-gradient-to-r from-emerald-900/90 to-green-800/90 border border-green-500/30 shadow-[0_0_30px_rgba(16,185,129,0.3)] backdrop-blur-md animate-in slide-in-from-top-5">
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-green-500/20 rounded-full border border-green-400/30">
        <Zap className="text-green-400 w-5 h-5 drop-shadow-[0_0_5px_rgba(74,222,128,0.8)]" />
      </div>
      <div className="ml-4 flex-1">
        <p className="text-lg font-bold text-white tracking-wide">
          🎉 +{amount} SOL earned!
        </p>
        <a 
          href={explorerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-green-300/80 hover:text-green-300 underline underline-offset-2 transition-colors mt-1 block"
        >
          View on Explorer
        </a>
      </div>
    </div>
  );
}
