// src/types/task.ts
export type Emotion = "Angry" | "Happy" | "Sad" | "Neutral" | "Fearful";
export type Difficulty = "easy" | "medium" | "hard";

// Ses etiketleme görevinin veri modeli
export interface Task {
  id: string;
  audioUrl: string;
  transcript: string;
  targetEmotion: Emotion;
  difficulty: Difficulty;
  isHoneypot: boolean; // Kullanıcının güvenilirliğini test etmek için
}
