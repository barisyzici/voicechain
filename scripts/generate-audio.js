const fs = require('fs');
const path = require('path');
const { promises: fsPromises } = fs;

const tasksPath = path.join(__dirname, '../src/data/tasks.json');
const audioDir = path.join(__dirname, '../public/audio');

const voiceMap = {
  Happy: 'EXAVITQu4vr4xnSDxMaL',
  Sad: 'VR6AewLTigWG4xSOukaG',
  Angry: 'ErXwobaYiN019PkySvjV',
  Neutral: 'pNInz6obpgDQGcFmaJgB',
  Fearful: 'yoZ06aMxZJJ28mfd3POQ',
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function generateAudio() {
  const apiKey = process.env.ELEVENLABS_API_KEY;

  if (!apiKey) {
    console.error('ELEVENLABS_API_KEY bulunamadı. Lütfen .env.local veya ortam değişkeni olarak ekleyin.');
    process.exit(1);
  }

  let tasks;
  try {
    const tasksJson = await fsPromises.readFile(tasksPath, 'utf8');
    tasks = JSON.parse(tasksJson);
  } catch (error) {
    console.error('tasks.json okunamadı:', error.message || error);
    process.exit(1);
  }

  await fsPromises.mkdir(audioDir, { recursive: true });

  for (let index = 0; index < tasks.length; index += 1) {
    const task = tasks[index];
    const voiceId = voiceMap[task.targetEmotion];
    const fileName = `task_${String(index + 1).padStart(3, '0')}.mp3`;
    const targetPath = path.join(audioDir, fileName);
    const publicUrl = `/audio/${fileName}`;

    if (!voiceId) {
      console.warn(`[${task.id}] Duygu için voice_id bulunamadı: ${task.targetEmotion}. Atlandı.`);
      continue;
    }

    console.log(`[${task.id}] ${task.targetEmotion} için ses üretiliyor...`);

    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: task.transcript,
          model_id: 'eleven_multilingual_v2',
          voice_settings: {
            stability: 0.5,
            similarity_boost: 0.75,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`${response.status} ${response.statusText} - ${errorText}`);
      }

      const arrayBuffer = await response.arrayBuffer();
      await fsPromises.writeFile(targetPath, Buffer.from(arrayBuffer));
      task.audioUrl = publicUrl;
      console.log(`[${task.id}] Oluşturuldu: ${publicUrl}`);
    } catch (error) {
      console.error(`[${task.id}] Hata oluştu, atlanıyor: ${error.message || error}`);
    }

    if (index < tasks.length - 1) {
      console.log('1 saniye bekleniyor...');
      await sleep(1000);
    }
  }

  try {
    await fsPromises.writeFile(tasksPath, JSON.stringify(tasks, null, 2) + '\n', 'utf8');
    console.log('tasks.json başarıyla güncellendi.');
  } catch (error) {
    console.error('tasks.json kaydedilemedi:', error.message || error);
    process.exit(1);
  }
}

generateAudio().catch((error) => {
  console.error('Beklenmeyen hata:', error.message || error);
  process.exit(1);
});
