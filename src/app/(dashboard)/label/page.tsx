"use client"

import { useState, useEffect, useRef, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Check,
  X,
  Zap,
  Trophy,
  Coins,
  Target,
  Wallet,
  ChevronDown,
} from "lucide-react"
import { useWallet } from "@solana/wallet-adapter-react"
import { useWalletModal } from '@solana/wallet-adapter-react-ui'
import { useAudioTask } from "@/hooks/useAudioTask"
import { useReward } from "@/hooks/useReward"

export default function LabelPage() {
const { publicKey, disconnect, connect, wallet } = useWallet()
const { setVisible } = useWalletModal()
  const { currentTask, submitTask, isLoading } = useAudioTask()
  const { balance, totalEarned, completedTasks, reliabilityScore, addReward } = useReward()

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [showSuccess, setShowSuccess] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Waveform bar heights - useMemo ile bir kez oluştur
  const waveformHeights = useMemo(() => {
    return Array.from({ length: 50 }, () => Math.random() * 20 + 4)
  }, [currentTask?.id]) // currentTask değişirse yeni waveform oluştur

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  // Progress'e göre aktif bar sayısını hesapla
  const activeBarCount = Math.floor((progress / 100) * 50)

  const [showDropdown, setShowDropdown] = useState(false)
   
  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleLoadedMetadata = () => {
      const dur = audio.duration
      setDuration(isNaN(dur) ? 0 : dur)
    }

    const handleCanPlay = () => {
      const dur = audio.duration
      setDuration(isNaN(dur) ? 0 : dur)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      setCurrentTime(0)
    }

    audio.addEventListener("timeupdate", handleTimeUpdate)
    audio.addEventListener("loadedmetadata", handleLoadedMetadata)
    audio.addEventListener("canplay", handleCanPlay)
    audio.addEventListener("ended", handleEnded)

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate)
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata)
      audio.removeEventListener("canplay", handleCanPlay)
      audio.removeEventListener("ended", handleEnded)
    }
  }, [])

  // Play/Pause kontrolü
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.play().catch((err) => console.error("Oynatma hatası:", err))
    } else {
      audio.pause()
    }
  }, [isPlaying])

  // Volume kontrolü
  useEffect(() => {
    const audio = audioRef.current
    if (audio) {
      audio.volume = volume
    }
  }, [volume])

  // Progress bar'a tıklanarak seek yapma
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || duration === 0) return

    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    const newTime = percent * duration

    audioRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleAction = async (action: "accept" | "reject") => {
    if (!currentTask || !publicKey || isSubmitting) return

    setIsSubmitting(true)
    try {
      const isCorrect = action === "accept"
      await submitTask(currentTask.id, isCorrect)

      // Ödül ekle
      const reward = 0.05
      addReward(reward, currentTask.id, currentTask.targetEmotion, action)

      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        setCurrentTime(0)
        setIsPlaying(false)
      }, 1500)
    } catch (error) {
      console.error("Görev gönderilirken hata:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const shortAddress = publicKey
    ? `${publicKey.toBase58().slice(0, 4)}...${publicKey.toBase58().slice(-4)}`
    : "Connect Wallet"

  if (isLoading || !currentTask) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-full border-2 border-violet-500 border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-white/60">Görev yükleniyor...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#030712] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#030712]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-transparent">
              VoiceChain
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="/label" className="text-white font-medium">
              Label
            </a>
            <a href="/leaderboard" className="text-white/60 hover:text-white transition-colors">
              Leaderboard
            </a>
            <a href="/profile" className="text-white/60 hover:text-white transition-colors">
              Profile
            </a>
          </nav>
<div className="relative">
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={() => {
      if (publicKey) {
        setShowDropdown(!showDropdown)
      } else {
        setVisible(true)
      }
    }}
    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
      publicKey
        ? "bg-white/10 border border-white/20 text-white"
        : "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-lg shadow-violet-500/25"
    }`}
  >
    <Wallet className="w-4 h-4" />
    {shortAddress}
    {publicKey && <ChevronDown className="w-4 h-4" />}
  </motion.button>

  {showDropdown && publicKey && (
    <div className="absolute right-0 top-12 bg-gray-900 border border-white/10 rounded-xl p-2 z-50 min-w-[160px]">
      <button
        onClick={() => { disconnect(); setShowDropdown(false) }}
        className="w-full text-left px-4 py-2 text-red-400 hover:bg-white/5 rounded-lg text-sm"
      >
        Disconnect
      </button>
    </div>
  )}
</div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12 pb-32">
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            >
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Check className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-green-400">Görev Gönderildi!</h3>
                <p className="text-white/60 mt-2">+0.05 SOL kazandın</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Task Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden"
        >
          {/* Gradient glow */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl" />

          <div className="relative p-8">
            {/* Task Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-sm text-white/40">Task ID</span>
                <h2 className="text-lg font-mono text-white/80">{currentTask.id}</h2>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/20 to-blue-500/20 border border-violet-500/30">
                <Coins className="w-4 h-4 text-violet-400" />
                <span className="font-medium text-violet-300">0.05 SOL</span>
              </div>
            </div>

            {/* Audio Player */}
            <div className="mb-8">
              {/* Waveform - 50 bars */}
              <div className="h-24 flex items-center justify-center gap-1 mb-4 px-4">
                {waveformHeights.map((height, i) => (
                  <div
                    key={i}
                    className={`rounded-full transition-all duration-100 ${
                      i < activeBarCount ? "bg-purple-500" : "bg-gray-600"
                    } ${isPlaying ? "waveform-bar" : ""}`}
                    style={{
                      width: "3px",
                      height: `${height}px`,
                      animationDelay: isPlaying ? `${i * 0.05}s` : "0s",
                    }}
                  />
                ))}
              </div>

              {/* Progress Bar - Tıklanabilir */}
              <div
                onClick={handleProgressClick}
                className="relative h-2 bg-gray-600 rounded-full mb-4 cursor-pointer group hover:h-3 transition-all"
              >
                {/* Mor overlay (ilerleme) */}
                <div
  className="absolute h-full bg-purple-500 rounded-full"
  style={{ width: `${progress}%` }}
/>

                {/* Progress marker circle */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full shadow-lg shadow-purple-500/50 opacity-0 group-hover:opacity-100"
                  animate={{ left: `${progress}%` }}
                  transition={{ duration: 0.05, ease: "linear" }}
                />
              </div>

              {/* Time Display */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-white/70 font-mono font-semibold">
                  {formatTime(currentTime)}
                </span>
                <span className="text-sm text-white/70 font-mono font-semibold">
                  {formatTime(isNaN(duration) ? 0 : duration)}
                </span>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.currentTime = Math.max(0, currentTime - 5)
                    }
                  }}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <SkipBack className="w-4 h-4" />
                </button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 flex items-center justify-center shadow-lg shadow-violet-500/30"
                >
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 ml-1" />
                  )}
                </motion.button>

                <button
                  onClick={() => {
                    if (audioRef.current) {
                      audioRef.current.currentTime = Math.min(duration, currentTime + 5)
                    }
                  }}
                  className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                >
                  <SkipForward className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-3">
                  <Volume2 className="w-4 h-4 text-white/40" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-24 h-1 bg-gray-700 rounded-full appearance-none cursor-pointer accent-purple-500"
                  />
                </div>
              </div>
            </div>

            {/* Hidden Audio Element */}
            <audio
  ref={audioRef}
  src={currentTask.audioUrl}
  preload="metadata"
  onTimeUpdate={(e) => setCurrentTime((e.target as HTMLAudioElement).currentTime)}
  onLoadedMetadata={(e) => {
    const dur = (e.target as HTMLAudioElement).duration
    setDuration(isNaN(dur) ? 0 : dur)
  }}
  onCanPlay={(e) => {
    const dur = (e.target as HTMLAudioElement).duration
    setDuration(isNaN(dur) ? 0 : dur)
  }}
  onEnded={() => { setIsPlaying(false); setCurrentTime(0) }}
/>

            {/* Target Emotion */}
            <div className="mb-6">
              <span className="text-sm text-white/40 mb-3 block">Aranan Duygusallık</span>
              <div className="flex flex-wrap gap-2">
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/80">
                  {currentTask.targetEmotion}
                </span>
              </div>
            </div>

            {/* Transcript */}
            <div className="mb-8">
              <span className="text-sm text-white/40 mb-3 block">Transkript</span>
              <p className="text-white/70 leading-relaxed bg-white/5 rounded-xl p-4 border border-white/10">
                {currentTask.transcript}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAction("reject")}
                disabled={isSubmitting}
                className="flex-1 py-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-medium flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="w-5 h-5" />
                {isSubmitting ? "Gönderiliyor..." : "Reddet"}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAction("accept")}
                disabled={isSubmitting}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium flex items-center justify-center gap-2 shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Check className="w-5 h-5" />
                {isSubmitting ? "Gönderiliyor..." : "Onayla"}
              </motion.button>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Stats Bar */}
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-0 left-0 right-0 border-t border-white/10 bg-[#030712]/90 backdrop-blur-xl"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="grid grid-cols-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <span className="text-sm text-white/40">Görevler</span>
                <p className="font-bold text-white">{completedTasks}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <span className="text-sm text-white/40">Güvenilirlik</span>
                <p className="font-bold text-white">{reliabilityScore}%</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                <Coins className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <span className="text-sm text-white/40">Kazanç</span>
                <p className="font-bold text-white">{totalEarned.toFixed(2)} SOL</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Trophy className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <span className="text-sm text-white/40">Bakiye</span>
                <p className="font-bold text-white">{balance.toFixed(2)} SOL</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
