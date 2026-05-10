// src/components/stats/StatsBar.tsx
"use client";

import React from 'react';

interface StatsBarProps {
  totalEarned: number;
  reliabilityScore: number;
  completedCount: number;
}

export function StatsBar({ totalEarned, reliabilityScore, completedCount }: StatsBarProps) {
  const getScoreColor = (score: number) => {
    if (score > 80) return "text-green-400";
    if (score >= 60) return "text-yellow-400";
    return "text-red-400";
  };

  const calculateRank = (taskCount: number) => {
    if (taskCount <= 5) return 500;
    if (taskCount <= 10) return 250;
    if (taskCount <= 20) return 100;
    return 42;
  };

  const userRank = calculateRank(completedCount);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
      <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4 py-3 px-6 rounded-2xl bg-gray-950/80 backdrop-blur-xl border border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
        
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm font-medium">Tasks:</span>
          <span className="text-white font-semibold">{completedCount}</span>
        </div>

        <div className="hidden sm:block w-px h-4 bg-white/10" />

        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm font-medium">Score:</span>
          <span className={`font-semibold ${getScoreColor(reliabilityScore)}`}>
            {reliabilityScore}/100
          </span>
        </div>

        <div className="hidden sm:block w-px h-4 bg-white/10" />

        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm font-medium">Earned:</span>
          <span className="text-purple-400 font-bold drop-shadow-[0_0_5px_rgba(168,85,247,0.5)]">
            {totalEarned.toFixed(3)} SOL
          </span>
        </div>

        <div className="hidden sm:block w-px h-4 bg-white/10" />

        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm font-medium">Rank:</span>
          <span className="text-blue-400 font-semibold drop-shadow-[0_0_5px_rgba(96,165,250,0.5)]">
            #{userRank}
          </span>
        </div>

      </div>
    </div>
  );
}
