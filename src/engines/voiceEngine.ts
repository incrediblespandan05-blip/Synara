import { VoiceProfile } from '../types/companion';

export const VOICE_PROFILES: VoiceProfile[] = [
  // 8 Female Neural Voices
  {
    id: 'f-clara',
    name: 'Clara',
    gender: 'female',
    roleTitle: 'British English · Calm & Poised',
    warmthTag: 'UK Warmth',
    description: 'Clear, unhurried British cadence with natural warmth and composure.',
    pitch: 1.0,
    rate: 0.96,
    preferredVoiceKeywords: ['sonia', 'libby', 'en-gb'],
    sampleLine: 'Take your time. There is no need to rush through what is on your mind.',
    neuralVoiceName: 'en-GB-SoniaNeural',
  },
  {
    id: 'f-elena',
    name: 'Elena',
    gender: 'female',
    roleTitle: 'Modern RP · Thoughtful',
    warmthTag: 'Articulate',
    description: 'Measured, articulate London English suited for reflective conversation.',
    pitch: 0.99,
    rate: 0.95,
    preferredVoiceKeywords: ['libby', 'sonia', 'en-gb'],
    sampleLine: 'Let us look at one piece at a time so everything feels a little clearer.',
    neuralVoiceName: 'en-GB-LibbyNeural',
  },
  {
    id: 'f-maya',
    name: 'Maya',
    gender: 'female',
    roleTitle: 'North American · Warm & Clear',
    warmthTag: 'Encouraging',
    description: 'Natural, conversational American English with steady, genuine warmth.',
    pitch: 1.0,
    rate: 0.97,
    preferredVoiceKeywords: ['aria', 'jenny', 'en-us'],
    sampleLine: 'I appreciate you sharing that openly. Even quiet progress is still progress.',
    neuralVoiceName: 'en-US-AriaNeural',
  },
  {
    id: 'f-nora',
    name: 'Nora',
    gender: 'female',
    roleTitle: 'Irish English · Gentle',
    warmthTag: 'Reassuring',
    description: 'Soft, melodic Irish-English tone that eases tension effortlessly.',
    pitch: 0.98,
    rate: 0.94,
    preferredVoiceKeywords: ['emily', 'en-ie'],
    sampleLine: 'You do not have to filter your thoughts here; speak however feels natural.',
    neuralVoiceName: 'en-IE-EmilyNeural',
  },
  {
    id: 'f-aria',
    name: 'Aria',
    gender: 'female',
    roleTitle: 'Australian English · Easygoing',
    warmthTag: 'Conversational',
    description: 'Relaxed, approachable Australian English for everyday conversation.',
    pitch: 1.0,
    rate: 0.98,
    preferredVoiceKeywords: ['natasha', 'en-au'],
    sampleLine: 'We can talk about something specific, or simply wander through your day.',
    neuralVoiceName: 'en-AU-NatashaNeural',
  },
  {
    id: 'f-sienna',
    name: 'Sienna',
    gender: 'female',
    roleTitle: 'British English · Gentle & Soft',
    warmthTag: 'Soft Tone',
    description: 'Light, gentle British voice that holds space calmly without rushing.',
    pitch: 0.97,
    rate: 0.94,
    preferredVoiceKeywords: ['maisie', 'en-gb'],
    sampleLine: 'Carrying that quietly around other people can be genuinely exhausting.',
    neuralVoiceName: 'en-GB-MaisieNeural',
  },
  {
    id: 'f-iris',
    name: 'Iris',
    gender: 'female',
    roleTitle: 'Canadian English · Crisp',
    warmthTag: 'Clarifying',
    description: 'Clean, attentive pacing that helps untangle complex thoughts.',
    pitch: 1.0,
    rate: 0.96,
    preferredVoiceKeywords: ['clara', 'en-ca'],
    sampleLine: 'Notice how clearly you just articulated what has been weighing on you.',
    neuralVoiceName: 'en-CA-ClaraNeural',
  },
  {
    id: 'f-lyra',
    name: 'Lyra',
    gender: 'female',
    roleTitle: 'North American · Evening Calm',
    warmthTag: 'Soothing',
    description: 'Gentle, unhurried delivery ideal for winding down after a long day.',
    pitch: 0.99,
    rate: 0.93,
    preferredVoiceKeywords: ['jenny', 'en-us'],
    sampleLine: 'The day is behind you now. Let your thoughts settle at their own pace.',
    neuralVoiceName: 'en-US-JennyNeural',
  },

  // 8 Male Neural Voices
  {
    id: 'm-julian',
    name: 'Julian',
    gender: 'male',
    roleTitle: 'British English · Composed',
    warmthTag: 'UK Grounded',
    description: 'Warm, articulate British English with a calm, reassuring cadence.',
    pitch: 0.94,
    rate: 0.95,
    preferredVoiceKeywords: ['ryan', 'en-gb'],
    sampleLine: 'Take a breath. Whatever today brought, we can unpack it calmly together.',
    neuralVoiceName: 'en-GB-RyanNeural',
  },
  {
    id: 'm-owen',
    name: 'Owen',
    gender: 'male',
    roleTitle: 'Modern RP · Thoughtful',
    warmthTag: 'Perspective',
    description: 'Balanced London English suited for clear, honest reflection.',
    pitch: 0.92,
    rate: 0.95,
    preferredVoiceKeywords: ['thomas', 'en-gb'],
    sampleLine: 'It sounds as though you are beginning to notice what drains your energy.',
    neuralVoiceName: 'en-GB-ThomasNeural',
  },
  {
    id: 'm-liam',
    name: 'Liam',
    gender: 'male',
    roleTitle: 'North American · Warm',
    warmthTag: 'Steady Friend',
    description: 'Approachable, natural American English without stiffness.',
    pitch: 0.95,
    rate: 0.96,
    preferredVoiceKeywords: ['andrew', 'en-us'],
    sampleLine: 'I hear you. You do not have to work through all of this on your own.',
    neuralVoiceName: 'en-US-AndrewNeural',
  },
  {
    id: 'm-theo',
    name: 'Theo',
    gender: 'male',
    roleTitle: 'North American · Candid',
    warmthTag: 'Natural',
    description: 'Conversational, understated voice—never scripted or stiff.',
    pitch: 0.96,
    rate: 0.97,
    preferredVoiceKeywords: ['guy', 'en-us'],
    sampleLine: 'Feeling disconnected in a crowded room is a very real kind of quiet.',
    neuralVoiceName: 'en-US-GuyNeural',
  },
  {
    id: 'm-noah',
    name: 'Noah',
    gender: 'male',
    roleTitle: 'Irish English · Attentive',
    warmthTag: 'Patient',
    description: 'Soft-spoken, patient Irish-English tone that leaves room to think.',
    pitch: 0.93,
    rate: 0.93,
    preferredVoiceKeywords: ['connor', 'en-ie'],
    sampleLine: 'I am listening. Say it however it comes to mind.',
    neuralVoiceName: 'en-IE-ConnorNeural',
  },
  {
    id: 'm-marcus',
    name: 'Marcus',
    gender: 'male',
    roleTitle: 'Australian English · Steady',
    warmthTag: 'Encouraging',
    description: 'Warm, grounded Australian English with quiet confidence.',
    pitch: 0.91,
    rate: 0.95,
    preferredVoiceKeywords: ['william', 'en-au'],
    sampleLine: 'Showing up and speaking honestly takes more courage than people realize.',
    neuralVoiceName: 'en-AU-WilliamNeural',
  },
  {
    id: 'm-leo',
    name: 'Leo',
    gender: 'male',
    roleTitle: 'North American · Deep & Warm',
    warmthTag: 'Conversational',
    description: 'Rich, clear American English for grounded, reassuring chats.',
    pitch: 0.94,
    rate: 0.96,
    preferredVoiceKeywords: ['brian', 'en-us'],
    sampleLine: 'That sounds like a genuine step forward. How did it feel afterward?',
    neuralVoiceName: 'en-US-BrianNeural',
  },
  {
    id: 'm-ethan',
    name: 'Ethan',
    gender: 'male',
    roleTitle: 'Canadian English · Relaxed',
    warmthTag: 'Low-Pressure',
    description: 'Calm, unforced Canadian English for easy everyday company.',
    pitch: 0.94,
    rate: 0.96,
    preferredVoiceKeywords: ['liam', 'en-ca'],
    sampleLine: 'No big agenda—just glad to spend a few quiet minutes talking with you.',
    neuralVoiceName: 'en-CA-LiamNeural',
  },
];

export function getVoiceProfile(id: string): VoiceProfile {
  return VOICE_PROFILES.find((v) => v.id === id) ?? VOICE_PROFILES[0];
}

let activePlaybackToken = 0;
let activeAudio: HTMLAudioElement | null = null;
let activeAudioUrl: string | null = null;

function cleanupAudio(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.src = '';
    activeAudio = null;
  }
  if (activeAudioUrl) {
    URL.revokeObjectURL(activeAudioUrl);
    activeAudioUrl = null;
  }
}

function cleanTextForSpeech(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/\n+/g, ' ')
    .trim();
}

async function speakWithNeuralServer(
  text: string,
  profile: VoiceProfile,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): Promise<boolean> {
  try {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: cleanTextForSpeech(text),
        voiceName: profile.neuralVoiceName,
      }),
    });

    if (!res.ok || token !== activePlaybackToken) return false;
    const blob = await res.blob();
    if (blob.size < 100 || token !== activePlaybackToken) return false;

    const url = URL.createObjectURL(blob);
    activeAudioUrl = url;
    const audio = new Audio(url);
    activeAudio = audio;

    audio.onplay = () => {
      if (token === activePlaybackToken) onStart?.();
    };
    audio.onended = () => {
      cleanupAudio();
      if (token === activePlaybackToken) onEnd?.();
    };
    audio.onerror = () => {
      cleanupAudio();
      if (token === activePlaybackToken) onEnd?.();
    };

    await audio.play();
    return true;
  } catch {
    return false;
  }
}

function speakWithBrowserFallback(
  text: string,
  profile: VoiceProfile,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanTextForSpeech(text));
  utterance.lang = 'en-GB';
  utterance.pitch = profile.gender === 'male' ? 0.78 : profile.pitch;
  utterance.rate = profile.rate;
  utterance.onstart = () => {
    if (token === activePlaybackToken) onStart?.();
  };
  utterance.onend = () => {
    if (token === activePlaybackToken) onEnd?.();
  };
  utterance.onerror = () => {
    if (token === activePlaybackToken) onEnd?.();
  };
  window.speechSynthesis.speak(utterance);
}

export async function speakText(
  text: string,
  voiceId: string,
  onStart?: () => void,
  onEnd?: () => void
): Promise<void> {
  stopSpeaking();
  const token = ++activePlaybackToken;
  const profile = getVoiceProfile(voiceId);

  const ok = await speakWithNeuralServer(text, profile, token, onStart, onEnd);
  if (ok || token !== activePlaybackToken) return;

  speakWithBrowserFallback(text, profile, token, onStart, onEnd);
}

export function stopSpeaking(): void {
  activePlaybackToken += 1;
  cleanupAudio();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export interface SpeechRecognitionHandle {
  stop: () => void;
}

export function startListening(
  onResult: (transcript: string, isFinal: boolean) => void,
  onError: (message: string) => void,
  onEnd: () => void
): SpeechRecognitionHandle | null {
  if (typeof window === 'undefined') return null;
  const SpeechRec =
    (
      window as unknown as {
        SpeechRecognition?: new () => unknown;
        webkitSpeechRecognition?: new () => unknown;
      }
    ).SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => unknown })
      .webkitSpeechRecognition;

  if (!SpeechRec) {
    onError(
      'Voice input is not supported in this browser. You can still type freely or use voice playback.'
    );
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognition = new SpeechRec() as any;
  recognition.lang = 'en-GB';
  recognition.interimResults = true;
  recognition.continuous = false;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onresult = (event: any) => {
    let transcript = '';
    let isFinal = false;
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
      if (event.results[i].isFinal) isFinal = true;
    }
    onResult(transcript, isFinal);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  recognition.onerror = (event: any) => {
    onError(
      event?.error === 'not-allowed'
        ? 'Microphone permission was denied.'
        : 'Could not hear audio clearly.'
    );
  };

  recognition.onend = () => onEnd();

  try {
    recognition.start();
    return { stop: () => recognition.stop() };
  } catch {
    onError('Could not start microphone.');
    return null;
  }
}
