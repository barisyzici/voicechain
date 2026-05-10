// src/app/page.tsx
"use client";

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletButton } from '@/components/wallet/WalletButton';
import { motion } from 'framer-motion';
import { Wallet, Headphones, Coins } from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();
  const { connected } = useWallet();

  useEffect(() => {
    if (connected) {
      router.push('/label');
    }
  }, [connected, router]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
  };

  return (
    <div className="min-h-screen bg-gray-950 relative overflow-hidden flex flex-col items-center justify-center text-white font-sans selection:bg-purple-500/30">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.2, 1], x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], x: [0, -40, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px]"
        />
      </div>

      <main className="relative z-10 w-full max-w-6xl mx-auto px-6 py-20 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-purple-300 mb-8 backdrop-blur-sm shadow-[0_0_15px_rgba(168,85,247,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            Live on Solana Devnet
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-gray-200 to-gray-500 leading-tight">
            Earn Crypto by <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500 drop-shadow-sm">
              Training AI Voices
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Listen. Label. Get paid in SOL. Join the decentralized workforce shaping the future of AI audio models.
          </p>

          <div className="flex flex-col items-center gap-4">
            <div className="scale-125 transform shadow-[0_0_40px_-10px_rgba(168,85,247,0.5)] rounded-lg transition-transform hover:scale-110">
              <WalletButton />
            </div>
            <p className="text-sm text-gray-500 mt-4 font-medium tracking-wide">Connect to start earning immediately</p>
          </div>
        </motion.div>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors shadow-lg">
            <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-6 border border-blue-500/30 shadow-inner">
              <Wallet className="text-blue-400" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">1. Connect Wallet</h3>
            <p className="text-gray-400 leading-relaxed">Link your Phantom or Backpack wallet to join the network. No sign-up required.</p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors shadow-lg">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center mb-6 border border-purple-500/30 shadow-inner">
              <Headphones className="text-purple-400" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">2. Listen & Label</h3>
            <p className="text-gray-400 leading-relaxed">Review short AI-generated audio clips and verify emotion matches to train models.</p>
          </motion.div>

          <motion.div variants={itemVariants} className="p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors shadow-lg">
            <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center mb-6 border border-green-500/30 shadow-inner">
              <Coins className="text-green-400" size={28} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">3. Earn SOL</h3>
            <p className="text-gray-400 leading-relaxed">Get instant micro-payments directly to your wallet for every correct label submitted.</p>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }} className="mt-24 pt-10 border-t border-white/10 w-full text-center">
          <p className="text-sm text-gray-500 mb-8 uppercase tracking-widest font-bold">Powered By</p>
          <div className="flex items-center justify-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="text-2xl font-extrabold tracking-tighter">SOLANA</div>
            <div className="text-2xl font-extrabold tracking-tighter">ElevenLabs</div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
