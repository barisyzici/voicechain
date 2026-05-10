// src/app/api/get-task/route.ts
import { NextResponse } from 'next/server';
import { fetchTaskFromElevenLabs } from '@/lib/elevenlabs/client';
import { ApiResponse } from '@/types/api';
import { Task } from '@/types/task';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const task = await fetchTaskFromElevenLabs();
    return NextResponse.json<ApiResponse<Task>>({ success: true, data: task });
  } catch (error) {
    return NextResponse.json<ApiResponse>({ success: false, error: 'Görev alınamadı' }, { status: 500 });
  }
}
