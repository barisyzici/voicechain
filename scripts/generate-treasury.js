// scripts/generate-treasury.js
const { Keypair, Connection, clusterApiUrl, LAMPORTS_PER_SOL } = require('@solana/web3.js');
const bs58 = require('bs58').default || require('bs58'); 

async function main() {
  console.log("Hazine (Treasury) Cüzdanı Oluşturuluyor...\n");

  // Yeni bir keypair oluştur
  const keypair = Keypair.generate();
  const publicKey = keypair.publicKey.toBase58();
  
  // Private key'i bs58 formatına çevir
  const privateKeyBs58 = bs58.encode(keypair.secretKey);

  console.log("✅ Cüzdan başarıyla oluşturuldu!\n");
  console.log(`Public Key: ${publicKey}`);
  console.log(`Private Key (bs58): ${privateKeyBs58}\n`);

  console.log("Devnet'ten 2 SOL airdrop isteniyor...");
  try {
    const connection = new Connection(clusterApiUrl('devnet'), 'confirmed');
    const signature = await connection.requestAirdrop(keypair.publicKey, 2 * LAMPORTS_PER_SOL);
    
    const latestBlockHash = await connection.getLatestBlockhash();
    await connection.confirmTransaction({
      blockhash: latestBlockHash.blockhash,
      lastValidBlockHeight: latestBlockHash.lastValidBlockHeight,
      signature: signature,
    });
    
    console.log("✅ Airdrop başarılı! Cüzdanınızda 2 SOL var.\n");
  } catch (error) {
    console.error("❌ Airdrop başarısız oldu. (Devnet rate limitine takılmış olabilirsiniz)");
    console.error("Sorun değil, işlemi manuel olarak şu adresten yapabilirsiniz:");
    console.error(`👉 https://faucet.solana.com/?walletAddress=${publicKey}\n`);
  }

  console.log("==== SONRAKİ ADIMLAR ====");
  console.log("1. Proje kök dizinindeki .env.local dosyasını açın (yoksa oluşturun).");
  console.log("2. Şu satırı ekleyin veya güncelleyin:");
  console.log(`\nTREASURY_PRIVATE_KEY=${privateKeyBs58}\n`);
  console.log("Güvenlik Uyarısı: Bu private key'i asla Git'e pushlamayın!");
}

main();
