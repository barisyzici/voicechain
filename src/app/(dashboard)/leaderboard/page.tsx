// src/app/(dashboard)/leaderboard/page.tsx
"use client";

import React, { useMemo } from 'react';
import Link from 'next/link';
import { useWallet } from '@solana/wallet-adapter-react';
import { useReward } from '@/hooks/useReward';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

// Mock leaderboard verisi - 10 kullanıcı
const MOCK_LEADERBOARD = [
  { walletAddress: '7xKX...mP3q', tasksCompleted: 142, totalEarned: 0.142, reliabilityScore: 98 },
  { walletAddress: '3nPQ...vR8w', tasksCompleted: 128, totalEarned: 0.128, reliabilityScore: 95 },
  { walletAddress: '9mJK...tY2x', tasksCompleted: 115, totalEarned: 0.115, reliabilityScore: 92 },
  { walletAddress: '2bNM...sL5z', tasksCompleted: 98, totalEarned: 0.098, reliabilityScore: 89 },
  { walletAddress: '5hRT...uQ7c', tasksCompleted: 87, totalEarned: 0.087, reliabilityScore: 86 },
  { walletAddress: '8pWV...nK4d', tasksCompleted: 76, totalEarned: 0.076, reliabilityScore: 83 },
  { walletAddress: '4cYB...eJ9f', tasksCompleted: 64, totalEarned: 0.064, reliabilityScore: 79 },
  { walletAddress: '6dZC...fH1g', tasksCompleted: 53, totalEarned: 0.053, reliabilityScore: 75 },
  { walletAddress: '1eFD...gG6h', tasksCompleted: 41, totalEarned: 0.041, reliabilityScore: 71 },
  { walletAddress: '0fGE...hF3i', tasksCompleted: 29, totalEarned: 0.029, reliabilityScore: 67 }
];

interface LeaderboardEntry {
  walletAddress: string;
  tasksCompleted: number;
  totalEarned: number;
  reliabilityScore: number;
  isCurrentUser?: boolean;
  rank: number;
}

export default function LeaderboardPage() {
  const { connected, publicKey } = useWallet();
  const { completedTasks, totalEarned, reliabilityScore } = useReward();

  // Mevcut kullanıcıyı almak için
  const currentUserAddress = publicKey?.toBase58();
  const shortCurrentAddress = currentUserAddress
    ? `${currentUserAddress.slice(0, 4)}...${currentUserAddress.slice(-4)}`
    : null;

  // Leaderboard verisi hesapla - mevcut kullanıcı eklenmiş, reliabilityScore'a göre sıralanmış
  const leaderboardData = useMemo(() => {
    let allEntries = [...MOCK_LEADERBOARD];

    // Mevcut kullanıcıyı ekle (varsa)
    if (currentUserAddress) {
      allEntries = [
        {
          walletAddress: shortCurrentAddress!,
          tasksCompleted: completedTasks,
          totalEarned,
          reliabilityScore
        },
        ...allEntries
      ];
    }

    // reliabilityScore'a göre büyükten küçüğe sırala
    allEntries.sort((a, b) => b.reliabilityScore - a.reliabilityScore);

    // Rank ekle
    return allEntries.map((entry, index) => ({
      ...entry,
      rank: index + 1,
      isCurrentUser: entry.walletAddress === shortCurrentAddress
    }));
  }, [currentUserAddress, completedTasks, totalEarned, reliabilityScore, shortCurrentAddress]);

  // Mevcut kullanıcının sırası
  const currentUserRank = leaderboardData.find((entry) => entry.isCurrentUser)?.rank;

  // Ranking emojileri
  const getRankEmoji = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return '';
  };

  // Rank satırının stil'i (top 3 için özel renkler)
  const getRowStyle = (rank: number) => {
    if (rank === 1) return 'bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border-yellow-500/30';
    if (rank === 2) return 'bg-gradient-to-r from-gray-400/10 to-gray-500/10 border-gray-400/30';
    if (rank === 3) return 'bg-gradient-to-r from-orange-600/10 to-orange-700/10 border-orange-600/30';
    return '';
  };

  // Score rengini belirle
  const getScoreColor = (score: number) => {
    if (score > 80) return 'text-green-400';
    if (score >= 60) return 'text-yellow-400';
    return 'text-red-400';
  };

  if (!connected) {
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
            <h1 className="text-3xl font-bold text-white mb-4">🏆 Leaderboard</h1>
            <p className="text-gray-400 text-lg">Connect your wallet to view the leaderboard.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-purple-950/20 to-gray-950 flex flex-col font-sans selection:bg-purple-500/30">
      {/* Header */}
      <header className="w-full p-4 sm:p-6 border-b border-white/5 bg-black/20 backdrop-blur-md z-10 sticky top-0">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link
            href="/label"
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-white/80 hover:text-white text-sm font-medium"
          >
            <ArrowLeft size={16} />
            Back to Labeling
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">🏆 Leaderboard</h1>
          <div className="w-24" /> {/* Spacer for alignment */}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Current User Info */}
          {currentUserRank && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30"
            >
              <p className="text-center text-gray-300">
                Your Rank: <span className="font-bold text-purple-400">#{currentUserRank}</span>
                {currentUserRank <= 3 && <span className="ml-2">{getRankEmoji(currentUserRank)}</span>}
              </p>
            </motion.div>
          )}

          {/* Leaderboard Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="overflow-x-auto rounded-2xl border border-white/10 bg-black/20"
          >
            <table className="w-full">
              {/* Table Header */}
              <thead>
                <tr className="bg-white/5 border-b border-white/10">
                  <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Wallet
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Tasks
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-left text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Score
                  </th>
                  <th className="px-4 sm:px-6 py-4 text-right text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider">
                    Earned
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-white/5">
                {leaderboardData.map((entry, index) => (
                  <motion.tr
                    key={`${entry.walletAddress}-${entry.rank}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className={`transition-colors hover:bg-white/5 ${
                      entry.isCurrentUser
                        ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 border-l-2 border-purple-500'
                        : getRowStyle(entry.rank)
                    }`}
                  >
                    {/* Rank */}
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{getRankEmoji(entry.rank)}</span>
                        <span className="font-bold text-white text-sm sm:text-base">#{entry.rank}</span>
                      </div>
                    </td>

                    {/* Wallet */}
                    <td className="px-4 sm:px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs sm:text-sm text-purple-300">{entry.walletAddress}</span>
                        {entry.isCurrentUser && (
                          <span className="px-2 py-1 rounded text-xs font-semibold bg-purple-500/30 text-purple-200 border border-purple-500/50">
                            YOU
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Tasks */}
                    <td className="px-4 sm:px-6 py-4">
                      <span className="font-semibold text-white text-sm sm:text-base">{entry.tasksCompleted}</span>
                    </td>

                    {/* Score */}
                    <td className="px-4 sm:px-6 py-4">
                      <span className={`font-bold text-sm sm:text-base ${getScoreColor(entry.reliabilityScore)}`}>
                        {entry.reliabilityScore}/100
                      </span>
                    </td>

                    {/* Earned */}
                    <td className="px-4 sm:px-6 py-4 text-right">
                      <span className="font-bold text-purple-400 text-sm sm:text-base">
                        {entry.totalEarned.toFixed(3)} SOL
                      </span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* Legend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10"
          >
            <p className="text-sm text-gray-400">
              <span className="font-semibold text-gray-300">Leaderboard Updated:</span> Every time a user completes a
              task. Ranking based on Reliability Score.
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
