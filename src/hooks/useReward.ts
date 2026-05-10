// src/hooks/useReward.ts
"use client";

import { useState, useEffect } from 'react';
import { useWallet, useConnection } from '@solana/wallet-adapter-react';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';

export interface RewardHistory {
  taskId: string;
  emotion: string;
  decision: 'accept' | 'reject';
  amount: number;
  timestamp: number;
}

export function useReward() {
  const { publicKey } = useWallet();
  const { connection } = useConnection();
  
  const [balance, setBalance] = useState<number>(0);
  const [totalEarned, setTotalEarned] = useState<number>(0);
  const [completedTasks, setCompletedTasks] = useState<number>(0);
  const [reliabilityScore, setReliabilityScore] = useState<number>(100);
  const [rewardHistory, setRewardHistory] = useState<RewardHistory[]>([]);
  const [isClient, setIsClient] = useState<boolean>(false);

  // SSR (Server-Side Rendering) uyarısını önlemek için guard
  useEffect(() => {
    setIsClient(true);
    const storedEarned = localStorage.getItem('voicechain_earned');
    const storedTasks = localStorage.getItem('voicechain_tasks');
    const storedScore = localStorage.getItem('voicechain_score');
    const storedHistory = localStorage.getItem('voicechain_history');
    
    if (storedEarned) setTotalEarned(parseFloat(storedEarned));
    if (storedTasks) setCompletedTasks(parseInt(storedTasks, 10));
    if (storedScore) setReliabilityScore(parseInt(storedScore, 10));
    if (storedHistory) {
      try {
        setRewardHistory(JSON.parse(storedHistory));
      } catch (error) {
        console.error("Geçmiş yüklenirken hata:", error);
      }
    }
  }, []);

  // Solana ağından gerçek bakiyeyi çekme efekti
  useEffect(() => {
    if (!publicKey) {
      setBalance(0);
      return;
    }

    const fetchBalance = async () => {
      try {
        const lamports = await connection.getBalance(publicKey);
        setBalance(lamports / LAMPORTS_PER_SOL);
      } catch (error) {
        console.error("Bakiyeyi çekerken hata oluştu:", error);
      }
    };

    // İlk yüklemede bakiyeyi çek
    fetchBalance();

    // Her 10 saniyede bir bakiyeyi güncelle
    const intervalId = setInterval(fetchBalance, 10000);

    return () => clearInterval(intervalId);
  }, [publicKey, connection]);

  const addReward = (amount: number, taskId: string, emotion: string, decision: 'accept' | 'reject') => {
    if (!isClient) return;
    
    const newEarned = totalEarned + amount;
    const newTasks = completedTasks + 1;
    
    setTotalEarned(newEarned);
    setCompletedTasks(newTasks);
    
    // Anlık geri bildirim için bakiyeyi manuel artırıyoruz
    // (Sonraki 10 saniyelik RPC güncellemesinde ağdan gerçek değer gelecek)
    setBalance(prev => prev + amount);
    
    // Geçmiş kayıtlarına yeni görev ekle
    const newHistoryEntry: RewardHistory = {
      taskId,
      emotion,
      decision,
      amount,
      timestamp: Date.now()
    };
    
    // Max 50 kayıt tut (en yenileri)
    const updatedHistory = [newHistoryEntry, ...rewardHistory].slice(0, 50);
    setRewardHistory(updatedHistory);
    
    localStorage.setItem('voicechain_earned', newEarned.toString());
    localStorage.setItem('voicechain_tasks', newTasks.toString());
    localStorage.setItem('voicechain_history', JSON.stringify(updatedHistory));
  };

  const updateScore = (newScore: number) => {
    if (!isClient) return;
    
    // Score'u 0-100 arasında sınırla
    const clampedScore = Math.max(0, Math.min(100, newScore));
    setReliabilityScore(clampedScore);
    localStorage.setItem('voicechain_score', clampedScore.toString());
  };

  return { balance, totalEarned, completedTasks, reliabilityScore, rewardHistory, addReward, updateScore };
}
