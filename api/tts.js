import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const ALLOWED_VOICES = new Set([
  // 8 Female Neural Voices
  'en-GB-SoniaNeural',
  'en-GB-LibbyNeural',
  'en-US-AriaNeural',
  'en-IE-EmilyNeural',
  'en-AU-NatashaNeural',
  'en-GB-MaisieNeural',
  'en-CA-ClaraNeural',
  'en-US-JennyNeural',
  // 8 Male Neural Voices
  'en-GB-RyanNeural',
  'en-GB-ThomasNeural',
  'en-US-AndrewNeural',
  'en-US-GuyNeural',
  'en-IE-ConnorNeural',
  'en-AU-WilliamNeural',
  'en-US-BrianNeural',
  'en-CA-LiamNeural',
]);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const text = String(body.text || '').trim().slice(0, 2000);
    const voiceName = ALLOWED_VOICES.has(body.voiceName)
      ? body.voiceName
      : 'en-GB-SoniaNeural';

    if (!text) {
      res.status(400).json({ error: 'Text is required' });
      return;
    }

    const tts = new MsEdgeTTS();
    await tts.setMetadata(
      voiceName,
      OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3
    );

    const { audioStream } = tts.toStream(text);
    const chunks = [];
    for await (const chunk of audioStream) {
      chunks.push(chunk);
    }

    const buffer = Buffer.concat(chunks);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).send(buffer);
  } catch (err) {
    res.status(500).json({ error: 'TTS generation failed' });
  }
}
