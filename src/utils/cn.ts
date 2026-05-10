// src/utils/cn.ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Tailwind class'larını güvenli şekilde birleştirir
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
