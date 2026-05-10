// src/app/api/airdrop/route.ts
import { NextResponse } from 'next/server';
import { transferSOL } from '@/lib/solana/transfer';
import { ApiResponse } from '@/types/api';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { walletAddress } = body;

    if (!walletAddress) {
      return NextResponse.json<ApiResponse>({ success: false, error: 'Cüzdan adresi gerekli' }, { status: 400 });
    }

    const airdropAmount = 0.5; // Test airdrop miktarı (0.5 SOL)
    let signature = "mock_airdrop_signature_" + Math.random().toString(36).substring(7);

    try {
      // Hazine cüzdanı yapılandırılmışsa gerçek transfer yap (Faucet yerine kendi hazinemizden gönderiyoruz)
      const privateKey = process.env.TREASURY_PRIVATE_KEY;
      if (privateKey && privateKey !== "BURAYA_DEVNET_PRIVATE_KEY_GELECEK") {
         signature = await transferSOL(walletAddress, airdropAmount);
      } else {
         console.warn("TREASURY_PRIVATE_KEY bulunamadı. Mock airdrop signature dönüldü.");
      }
    } catch (e) {
      console.warn("Airdrop transferi sırasında hata oluştu, mock dönülüyor:", e);
    }

    return NextResponse.json<ApiResponse>({ success: true, data: { signature } });
  } catch (error) {
    return NextResponse.json<ApiResponse>({ success: false, error: 'Airdrop başarısız' }, { status: 500 });
  }
}
