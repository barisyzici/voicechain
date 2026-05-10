// src/app/api/submit-label/route.ts
import { NextResponse } from 'next/server';
import { transferSOL } from '@/lib/solana/transfer';
import { ApiResponse } from '@/types/api';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { taskId, isCorrect, walletAddress } = body;

    if (!walletAddress) {
      return NextResponse.json<ApiResponse>({ success: false, error: 'Cüzdan adresi gerekli' }, { status: 400 });
    }

    const rewardAmount = 0.001; // Sabit ödül miktarı
    let txSignature = "mock_tx_" + Math.random().toString(36).substring(7);

    try {
      // Eğer geçerli bir private key varsa gerçek transferi yap
      if (process.env.TREASURY_PRIVATE_KEY && process.env.TREASURY_PRIVATE_KEY !== "BURAYA_DEVNET_PRIVATE_KEY_GELECEK") {
         txSignature = await transferSOL(walletAddress, rewardAmount);
      }
    } catch (e) {
      console.warn("Transfer atlandı veya başarısız oldu", e);
    }

    return NextResponse.json<ApiResponse>({ 
      success: true, 
      data: { reward: rewardAmount, txSignature, isCorrect } 
    });
  } catch (error) {
    return NextResponse.json<ApiResponse>({ success: false, error: 'Etiket kaydedilemedi' }, { status: 500 });
  }
}
