// src/app/(dashboard)/profile/page.tsx
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useWallet } from '@solana/wallet-adapter-react';
import { useReward } from '@/hooks/useReward';
import { motion } from 'framer-motion';
import { Copy, ExternalLink, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const { connected, publicKey } = useWallet();
  const { balance, totalEarned, completedTasks, reliabilityScore, rewardHistory } = useReward();
  const [copied, setCopied] = useState(false);

  // Cüzdan adresi yoksa geri yönlendir
  if (!connected || !publicKey) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 flex flex-col font-sans selection:bg-purple-500/30">
        <header className="w-full p-4 sm:p-6 border-b border-white/5 bg-black/20 backdrop-blur-md">
          <Link
            href="/label"
            className="flex items-center gap-2 w-fit px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/80 hover:text-white text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Back
          </Link>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">Profile</h1>
            <p className="text-gray-400 text-lg">Connect your wallet to view your profile and achievements.</p>
          </div>
        </div>
      </div>
    );
  }

  const walletAddress = publicKey.toBase58();
  const shortAddress = `${walletAddress.slice(0, 8)}...${walletAddress.slice(-8)}`;

  // Cüzdan adresinden gradient renk üret
  const generateGradient = (address: string) => {
    const hash = address.charCodeAt(0) + address.charCodeAt(address.length - 1);
    const hues = [
      'from-purple-600 to-blue-500',
      'from-pink-600 to-orange-500',
      'from-cyan-600 to-blue-600',
      'from-green-600 to-cyan-500',
      'from-violet-600 to-purple-500'
    ];
    return hues[hash % hues.length];
  };

  // Rank hesapla
  const calculateRank = (taskCount: number) => {
    if (taskCount <= 5) return 500;
    if (taskCount <= 10) return 250;
    if (taskCount <= 20) return 100;
    return 42;
  };

  // Skor rengini belirle
  const getScoreColor = (score: number) => {
    if (score > 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  const userRank = calculateRank(completedTasks);
  const nextMilestone = reliabilityScore < 80 ? 80 - reliabilityScore : null;

  // Saat dilimi doğru formatta göster
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Adres kopyala
  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    toast.success('Address copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 flex flex-col font-sans selection:bg-purple-500/30">
      {/* Header */}
      <header className="w-full p-4 sm:p-6 border-b border-white/5 bg-black/20 backdrop-blur-md z-10 sticky top-0">
        <Link
          href="/label"
          className="flex items-center gap-2 w-fit px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/80 hover:text-white text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Back to Labeling
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-6"
          >
            <div className="flex justify-center">
              <div className={`w-32 h-32 rounded-full bg-gradient-to-tr ${generateGradient(walletAddress)} flex items-center justify-center shadow-[0_0_30px_rgba(168,85,247,0.4)]`}>
                <span className="text-5xl font-bold text-white">{walletAddress.charAt(0)}</span>
              </div>
            </div>

            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Your Profile</h1>
              <p className="text-gray-400">Solana Devnet Labeler</p>
            </div>

            {/* Cüzdan Adresi */}
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <code className="text-sm font-mono text-purple-300">{shortAddress}</code>
              <button
                onClick={copyAddress}
                className="p-1 hover:bg-white/10 rounded transition-colors text-white/70 hover:text-white"
              >
                <Copy size={16} />
              </button>
              <a
                href={`https://explorer.solana.com/address/${walletAddress}?cluster=devnet`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1 hover:bg-white/10 rounded transition-colors text-white/70 hover:text-white"
              >
                <ExternalLink size={16} />
              </a>
            </div>

            <p className="text-gray-400 text-sm">Joined: Today</p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {/* Total Earned */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">💰 Total Earned</p>
                  <p className="text-3xl font-bold text-purple-400">{totalEarned.toFixed(3)} SOL</p>
                </div>
              </div>
            </div>

            {/* Tasks Completed */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">✅ Tasks Completed</p>
                  <p className="text-3xl font-bold text-green-400">{completedTasks}</p>
                </div>
              </div>
            </div>

            {/* Reliability Score */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">🎯 Reliability Score</p>
                  <p className={`text-3xl font-bold ${getScoreColor(reliabilityScore)}`}>
                    {reliabilityScore}/100
                  </p>
                </div>
              </div>
            </div>

            {/* Current Rank */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl hover:bg-white/10 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium mb-1">📊 Current Rank</p>
                  <p className="text-3xl font-bold text-blue-400">#{userRank}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Progress Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl"
          >
            <h2 className="text-xl font-bold text-white mb-4">Score Progress</h2>

            {/* Progress Bar */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-400">Reliability Score</span>
                <span className={`font-semibold ${getScoreColor(reliabilityScore)}`}>
                  {reliabilityScore}%
                </span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${reliabilityScore}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className={`h-full rounded-full transition-colors ${
                    reliabilityScore > 80
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                      : reliabilityScore >= 60
                        ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                        : 'bg-gradient-to-r from-red-500 to-rose-500'
                  }`}
                />
              </div>
            </div>

            {/* Milestone */}
            <div className="p-3 rounded-lg bg-black/40 border border-white/5">
              {nextMilestone ? (
                <p className="text-gray-300 text-sm">
                  🎯 <span className="font-semibold">Next Milestone:</span> Earn{' '}
                  <span className="text-yellow-400 font-bold">{nextMilestone}</span> more points to
                  reach Elite Labeler status (80+)
                </p>
              ) : (
                <p className="text-gray-300 text-sm">
                  🌟 <span className="font-semibold">Elite Labeler!</span> You've achieved
                  exceptional reliability. Keep up the outstanding work!
                </p>
              )}
            </div>
          </motion.div>

          {/* Activity Feed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl"
          >
            <h2 className="text-xl font-bold text-white mb-4">Recent Activity</h2>

            {rewardHistory.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-400">No tasks completed yet.</p>
                <p className="text-gray-500 text-sm mt-1">Start labeling to build your history!</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {rewardHistory.map((entry, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-black/40 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm text-purple-400">{entry.taskId}</span>
                          <span className="px-2 py-0.5 rounded text-xs bg-white/10 text-gray-300">
                            {entry.emotion}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-medium ${
                              entry.decision === 'accept'
                                ? 'bg-green-500/20 text-green-300'
                                : 'bg-red-500/20 text-red-300'
                            }`}
                          >
                            {entry.decision === 'accept' ? '✓ Accept' : '✗ Reject'}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">{formatDate(entry.timestamp)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-purple-400">+{entry.amount.toFixed(3)} SOL</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
