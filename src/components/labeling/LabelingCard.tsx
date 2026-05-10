// src/components/labeling/LabelingCard.tsx
"use client";

import React, { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { AudioPlayer } from '@/components/audio/AudioPlayer';
import { EmotionBadge } from '@/components/labeling/EmotionBadge';
import { useAudioTask } from '@/hooks/useAudioTask';
import { CheckCircle, XCircle } from 'lucide-react';
import { RewardToast } from '@/components/labeling/RewardToast';
import toast from 'react-hot-toast';

interface LabelingCardProps {
  onReward: (amount: number, txSignature: string, taskId: string, emotion: string, decision: 'accept' | 'reject') => void;
  reliabilityScore: number;
  onScoreUpdate: (newScore: number) => void;
}

export function LabelingCard({ onReward, reliabilityScore, onScoreUpdate }: LabelingCardProps) {
  const { connected } = useWallet();
  const { currentTask, submitTask, isLoading: taskLoading } = useAudioTask(); 
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAction = async (isCorrect: boolean) => {
    if (!currentTask || !connected) return;

    setIsSubmitting(true);
    try {
      // API'ye label sonucunu gönder
      const result = await submitTask(currentTask.id, isCorrect);
      
      if (result.success && result.data) {
        // Görev bilgileri ile reward'ı çağır
        onReward(
          result.data.reward,
          result.data.txSignature,
          currentTask.id,
          currentTask.targetEmotion,
          isCorrect ? 'accept' : 'reject'
        );
        
        // Her Accept veya Reject için +2 puan (max 100)
        const newScore = Math.min(100, reliabilityScore + 2);
        onScoreUpdate(newScore);
        console.log("Score güncellendi:", newScore);
        
        toast.custom((t) => (
          <RewardToast amount={result.data.reward} txSignature={result.data.txSignature} />
        ));
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to submit label. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (taskLoading || !currentTask) {
    return (
      <div className="w-full max-w-2xl mx-auto p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6 md:p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex flex-col gap-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="flex items-center justify-between relative z-10">
        <h2 className="text-xl font-bold text-white/90 tracking-wide">
          Task #{currentTask.id.slice(0, 8)}
        </h2>
        <EmotionBadge emotion={currentTask.targetEmotion} />
      </div>

      <div className="flex flex-col gap-6 relative z-10">
        <AudioPlayer audioUrl={currentTask.audioUrl} />
        
        <div className="bg-black/40 p-6 rounded-2xl border border-white/5 text-center shadow-inner">
          <p className="text-2xl text-white/80 italic font-light leading-relaxed">
            "{currentTask.transcript}"
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 relative z-10">
        <p className="text-center text-gray-400 text-sm uppercase tracking-widest font-semibold">
          Does the emotion match the transcript?
        </p>
        
        {!connected ? (
          <div className="text-center p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            Please connect your wallet to start labeling and earning SOL.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              disabled={isSubmitting}
              onClick={() => handleAction(true)}
              className="group flex flex-col items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-600/20 border border-green-500/30 hover:from-green-500/30 hover:to-emerald-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle className="text-green-400 group-hover:scale-110 transition-transform" />
                <span className="text-green-100 font-medium text-lg">Accept</span>
              </div>
              <span className="text-green-400/60 text-sm">— Sounds Correct —</span>
            </button>

            <button
              disabled={isSubmitting}
              onClick={() => handleAction(false)}
              className="group flex flex-col items-center justify-center p-4 rounded-2xl bg-gradient-to-br from-red-500/20 to-rose-600/20 border border-red-500/30 hover:from-red-500/30 hover:to-rose-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-1">
                <XCircle className="text-red-400 group-hover:scale-110 transition-transform" />
                <span className="text-red-100 font-medium text-lg">Reject</span>
              </div>
              <span className="text-red-400/60 text-sm">— Sounds Wrong —</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
