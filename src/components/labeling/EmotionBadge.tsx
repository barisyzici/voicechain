// src/components/labeling/EmotionBadge.tsx
"use client";

import React from 'react';
import { Emotion } from '@/types/task';

interface EmotionBadgeProps {
  emotion: Emotion;
}

export function EmotionBadge({ emotion }: EmotionBadgeProps) {
  const config: Record<Emotion, { color: string; emoji: string }> = {
    Angry: { color: "bg-red-500/20 text-red-500 border-red-500/30", emoji: "🔴" },
    Happy: { color: "bg-yellow-400/20 text-yellow-400 border-yellow-400/30", emoji: "😊" },
    Sad: { color: "bg-blue-400/20 text-blue-400 border-blue-400/30", emoji: "😢" },
    Neutral: { color: "bg-gray-400/20 text-gray-400 border-gray-400/30", emoji: "😐" },
    Fearful: { color: "bg-purple-400/20 text-purple-400 border-purple-400/30", emoji: "😨" }
  };

  const { color, emoji } = config[emotion] || config.Neutral;

  return (
    <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wider ${color}`}>
      <span>{emoji}</span>
      <span>{emotion}</span>
    </div>
  );
}
