// src/hooks/useAudioTask.ts
"use client";

import { useState, useEffect, useRef } from 'react';
import { Task } from '@/types/task';
import { useWallet } from '@solana/wallet-adapter-react';
import toast from 'react-hot-toast';

export function useAudioTask() {
  const [currentTask, setCurrentTask] = useState<Task | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { publicKey } = useWallet();
  const completedIdsRef = useRef<Set<string>>(new Set());

  const fetchNextTask = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/get-task');
      const data = await response.json();
      
      if (data.success && data.data) {
        setCurrentTask(data.data);
      } else {
        toast.error("Görev bulunamadı");
      }
    } catch (error) {
      console.error(error);
      toast.error("Bağlantı hatası");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNextTask();
  }, []);

  const submitTask = async (taskId: string, isCorrect: boolean) => {
    if (!publicKey) throw new Error("Cüzdan bağlı değil");
    
    // AI doğrulaması veya ağ simulasyonu için 1.5 saniyelik gecikme
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const res = await fetch('/api/submit-label', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskId,
          isCorrect,
          walletAddress: publicKey.toBase58()
        })
      });
      
      const data = await res.json();
      
      if (!data.success) {
        throw new Error(data.error);
      }
      
      completedIdsRef.current.add(taskId);
      
      // Görev başarıyla tamamlandıktan sonra yeni görev getir
      fetchNextTask();
      
      return data;
    } catch (error) {
      throw error;
    }
  };

  return { currentTask, submitTask, isLoading };
}
