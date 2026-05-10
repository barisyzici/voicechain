// src/lib/elevenlabs/mockData.ts
import { Task } from "@/types/task";
import tasksData from "@/data/tasks.json";

// JSON'dan rastgele bir mock görev döner
export const getMockTask = (): Task => {
  const tasks = tasksData as Task[];
  const randomIndex = Math.floor(Math.random() * tasks.length);
  return tasks[randomIndex];
};
