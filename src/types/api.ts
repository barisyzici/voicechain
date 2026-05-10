// src/types/api.ts
// Standart API dönüş modeli
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
