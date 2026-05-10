// src/lib/elevenlabs/client.ts
import { Task } from "@/types/task";
import { getMockTask } from "./mockData";

// ElevenLabs API'sinden veya Mock veriden görev getirir
export const fetchTaskFromElevenLabs = async (): Promise<Task> => {
  const useMock = process.env.USE_MOCK_DATA === "true";
  
  if (useMock) {
    return getMockTask();
  }
  
  // Burada gerçek ElevenLabs API implementasyonu yapılabilir
  throw new Error("ElevenLabs API entegrasyonu henüz aktif değil.");
};
