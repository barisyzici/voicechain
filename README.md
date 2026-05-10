# 🎙️ VoiceChain
### Decentralized RLHF Platform for AI Voice Models

> **Listen. Label. Earn SOL.** — Shape the future of AI audio on Solana.

🌐 **Live Demo:** https://voicechain.vercel.app

---

## 🏆 Hackathon Submission
**Web3 & AI Hackathon 2026** — Powered by Solana, ElevenLabs & v0 (Vercel)

---

## 🎯 The Problem

AI voice models require massive amounts of human-labeled data to improve emotion detection and speech naturalness. Today this work is:

- **Centralized** — controlled by a handful of companies
- **Opaque** — workers don't know how their data is used
- **Underpaid** — contributors earn pennies while companies earn billions

## 💡 The Solution

VoiceChain creates a **decentralized, transparent, and fairly compensated** RLHF (Reinforcement Learning from Human Feedback) marketplace for AI voice data.

Anyone with a Solana wallet can:
1. 🔌 **Connect** their Phantom wallet — no sign-up required
2. 🎧 **Listen** to AI-generated voice clips with emotion tags
3. ✅ **Label** whether the emotion matches the speech
4. 💰 **Earn** instant SOL micro-payments per task

---

## 🛠️ Sponsor Integration

| Sponsor | How We Used It |
|---------|----------------|
| ![Solana](https://img.shields.io/badge/Solana-9945FF?style=flat&logo=solana&logoColor=white) | Devnet wallet connection via `@solana/wallet-adapter-react`, treasury-based SOL micro-payments, real on-chain transfers |
| ![ElevenLabs](https://img.shields.io/badge/ElevenLabs-000000?style=flat&logoColor=white) | Text-to-Speech API for generating 10 emotion-tagged voice clips (Angry, Happy, Sad, Neutral, Fearful) with `eleven_multilingual_v2` model |
| ![Vercel](https://img.shields.io/badge/v0_Vercel-000000?style=flat&logo=vercel&logoColor=white) | UI components designed and iterated with v0.dev, deployed on Vercel |

---

## ✨ Features

### Core
- 🎵 **Real AI Audio** — ElevenLabs TTS with 5 distinct emotion models
- 💸 **Instant SOL Payments** — Treasury wallet transfers on task completion
- 🛡️ **Honeypot Protection** — Sybil attack prevention via planted trap tasks
- 📊 **Reliability Score** — Per-wallet reputation tracking (0-100)

### UX
- 🎚️ **Custom Audio Player** — Waveform visualizer with real-time progress
- 🏆 **Leaderboard** — Global ranking by reliability score
- 👤 **Profile Dashboard** — Task history, earnings, score progress
- 📱 **Responsive Design** — Mobile and desktop optimized

---

## 🏗️ Architecture
[User Browser]
↓ Phantom Wallet (sign)
[Next.js Frontend — v0 UI]
↓ fetch
[Next.js API Routes]          ← Treasury Keypair (server-only, never exposed)
↓                ↓
[Solana Devnet]    [ElevenLabs API / Mock JSON]

**Security:** Treasury private key lives exclusively in server-side API routes. Never sent to the client.

---

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/yourusername/voicechain
cd voicechain

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Fill in TREASURY_PRIVATE_KEY and ELEVENLABS_API_KEY

# Generate AI audio files
node scripts/generate-audio.js

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and connect your Phantom wallet.

---

## 🔮 Roadmap

- [ ] **$VOICE SPL Token** — Custom token instead of native SOL
- [ ] **On-chain Smart Contract** — Trustless payment distribution
- [ ] **DAO Governance** — Community votes on task curation
- [ ] **Real-time Leaderboard** — Supabase/Postgres backend
- [ ] **Mobile App** — React Native client
- [ ] **B2B API** — Voice quality control as a service for AI companies

---

Built with ❤️ at Web3 & AI Hackathon 2026