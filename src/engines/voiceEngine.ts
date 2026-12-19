import { VoiceProfile } from '../types/companion';

export const VOICE_PROFILES: VoiceProfile[] = [
  // 8 Female Voices
  {
    id: 'f-clara',
    name: 'Clara',
    gender: 'female',
    roleTitle: 'Warm & Grounded',
    warmthTag: 'Gentle Listener',
    description: 'Soft, unhurried cadence that feels like a calm late-afternoon chat.',
    pitch: 1.06,
    rate: 0.94,
    preferredVoiceKeywords: ['aria', 'jenny', 'samantha', 'female', 'natural'],
    sampleLine: "Hey, take your time. I'm right here, and there's no rush at all.",
  },
  {
    id: 'f-maya',
    name: 'Maya',
    gender: 'female',
    roleTitle: 'Bright & Encouraging',
    warmthTag: 'Upbeat Friend',
    description: 'Friendly, expressive tone that brings gentle warmth without being overwhelming.',
    pitch: 1.14,
    rate: 1.02,
    preferredVoiceKeywords: ['sara', 'ava', 'emma', 'google us english', 'zira'],
    sampleLine: "I'm really glad you told me that. Even small steps count for a lot.",
  },
  {
    id: 'f-elena',
    name: 'Elena',
    gender: 'female',
    roleTitle: 'Thoughtful & Poised',
    warmthTag: 'Reflective Guide',
    description: 'Clear, steady, and reassuring—great for untangling noisy thoughts.',
    pitch: 0.98,
    rate: 0.92,
    preferredVoiceKeywords: ['sonia', 'libby', 'karen', 'victoria', 'uk english female'],
    sampleLine: "Let's slow down for a moment and look at just one piece at a time.",
  },
  {
    id: 'f-nora',
    name: 'Nora',
    gender: 'female',
    roleTitle: 'Cozy & Reassuring',
    warmthTag: 'Safe Space',
    description: 'Mellow, comforting voice designed to ease social tension.',
    pitch: 0.95,
    rate: 0.89,
    preferredVoiceKeywords: ['moira', 'fiona', 'hazel', 'susan', 'female'],
    sampleLine: "You don't have to pretend everything's fine when you're talking with me.",
  },
  {
    id: 'f-aria',
    name: 'Aria',
    gender: 'female',
    roleTitle: 'Light & Curious',
    warmthTag: 'Easygoing',
    description: 'Conversational and natural—ideal for casual everyday check-ins.',
    pitch: 1.12,
    rate: 1.0,
    preferredVoiceKeywords: ['jenny', 'michelle', 'google', 'female'],
    sampleLine: "Tell me whatever's on your mind—no structure needed.",
  },
  {
    id: 'f-sienna',
    name: 'Sienna',
    gender: 'female',
    roleTitle: 'Empathetic & Steady',
    warmthTag: 'Deep Empathy',
    description: 'Rich, calm vocal tone that sits comfortably with heavy feelings.',
    pitch: 0.92,
    rate: 0.91,
    preferredVoiceKeywords: ['tessa', 'serena', 'kate', 'female'],
    sampleLine: "That sounds genuinely exhausting to carry around all day.",
  },
  {
    id: 'f-iris',
    name: 'Iris',
    gender: 'female',
    roleTitle: 'Crisp & Supportive',
    warmthTag: 'Clarity Coach',
    description: 'Articulate and encouraging, helping you spot your own progress.',
    pitch: 1.04,
    rate: 0.98,
    preferredVoiceKeywords: ['clara', 'ana', 'veena', 'female'],
    sampleLine: "Notice how clearly you just explained what you were feeling.",
  },
  {
    id: 'f-lyra',
    name: 'Lyra',
    gender: 'female',
    roleTitle: 'Soft & Dreamy',
    warmthTag: 'Evening Calm',
    description: 'Airy, soothing pace tailored for winding down after school or work.',
    pitch: 1.08,
    rate: 0.87,
    preferredVoiceKeywords: ['allison', 'samantha', 'zira', 'female'],
    sampleLine: "Today is behind you now. Let's just breathe and let it settle.",
  },

  // 8 Male Voices
  {
    id: 'm-liam',
    name: 'Liam',
    gender: 'male',
    roleTitle: 'Warm & Brotherly',
    warmthTag: 'Steady Friend',
    description: 'Relaxed, approachable voice that feels like talking to a trusted older brother.',
    pitch: 0.92,
    rate: 0.96,
    preferredVoiceKeywords: ['guy', 'andrew', 'daniel', 'male', 'natural'],
    sampleLine: "Hey, I hear you. You don't have to figure it all out by yourself.",
  },
  {
    id: 'm-julian',
    name: 'Julian',
    gender: 'male',
    roleTitle: 'Calm & Grounded',
    warmthTag: 'Quiet Anchor',
    description: 'Low, unhurried cadence that helps quiet down overwhelm.',
    pitch: 0.84,
    rate: 0.9,
    preferredVoiceKeywords: ['christopher', 'ryan', 'oliver', 'uk english male'],
    sampleLine: "Take a breath. Whatever happened today, we can unpack it slowly.",
  },
  {
    id: 'm-theo',
    name: 'Theo',
    gender: 'male',
    roleTitle: 'Friendly & Candid',
    warmthTag: 'Real Talk',
    description: 'Natural, conversational tone—never stiff, robotic, or preachy.',
    pitch: 0.98,
    rate: 1.01,
    preferredVoiceKeywords: ['brian', 'eric', 'mark', 'david', 'male'],
    sampleLine: "Honestly, feeling lonely in a crowded hallway is super real.",
  },
  {
    id: 'm-noah',
    name: 'Noah',
    gender: 'male',
    roleTitle: 'Gentle & Attentive',
    warmthTag: 'Soft Listener',
    description: 'Patient, soft-spoken delivery that leaves plenty of room for you.',
    pitch: 0.9,
    rate: 0.89,
    preferredVoiceKeywords: ['steffan', 'alex', 'tom', 'male'],
    sampleLine: "I'm listening. Say it however it comes out.",
  },
  {
    id: 'm-marcus',
    name: 'Marcus',
    gender: 'male',
    roleTitle: 'Confident & Kind',
    warmthTag: 'Encourager',
    description: 'Warm baritone that gently nudges you to believe in your own voice.',
    pitch: 0.82,
    rate: 0.95,
    preferredVoiceKeywords: ['roger', 'george', 'aaron', 'male'],
    sampleLine: "You showed up and tried today—don't underestimate how much courage that takes.",
  },
  {
    id: 'm-leo',
    name: 'Leo',
    gender: 'male',
    roleTitle: 'Light & Optimistic',
    warmthTag: 'Warm Spark',
    description: 'Easy, upbeat energy for lighter chats and celebrating small wins.',
    pitch: 1.02,
    rate: 1.03,
    preferredVoiceKeywords: ['jacob', 'tony', 'fred', 'male'],
    sampleLine: "That's awesome! Tell me how it felt when you actually went for it.",
  },
  {
    id: 'm-owen',
    name: 'Owen',
    gender: 'male',
    roleTitle: 'Thoughtful & Clear',
    warmthTag: 'Perspective',
    description: 'Balanced, articulate voice for reflecting on patterns and growth.',
    pitch: 0.88,
    rate: 0.94,
    preferredVoiceKeywords: ['arthur', 'simon', 'mark', 'male'],
    sampleLine: "It sounds like you're starting to notice what drains you and what helps.",
  },
  {
    id: 'm-ethan',
    name: 'Ethan',
    gender: 'male',
    roleTitle: 'Chill & Present',
    warmthTag: 'Low-Pressure',
    description: 'Casual, laid-back voice for when you just want someone around.',
    pitch: 0.94,
    rate: 0.97,
    preferredVoiceKeywords: ['davis', 'jason', 'daniel', 'male'],
    sampleLine: "No big agenda—just glad we're hanging out for a bit.",
  },
];

export function getVoiceProfile(id: string): VoiceProfile {
  return VOICE_PROFILES.find((v) => v.id === id) ?? VOICE_PROFILES[0];
}

function pickBestSystemVoice(
  profile: VoiceProfile,
  available: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | null {
  if (available.length === 0) return null;
  const englishVoices = available.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = englishVoices.length > 0 ? englishVoices : available;

  for (const kw of profile.preferredVoiceKeywords) {
    const match = pool.find((v) => v.name.toLowerCase().includes(kw));
    if (match) return match;
  }

  // Fallback by gender index spread so different profiles still get distinct voices if available
  const idx = VOICE_PROFILES.findIndex((p) => p.id === profile.id);
  return pool[Math.abs(idx) % pool.length] ?? pool[0];
}

export function speakText(
  text: string,
  voiceId: string,
  onStart?: () => void,
  onEnd?: () => void
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const profile = getVoiceProfile(voiceId);
  const cleanText = text.replace(/\*\*/g, '').replace(/\[(.*?)\]\(.*?\)/g, '$1');
  const utterance = new SpeechSynthesisUtterance(cleanText);

  const voices = window.speechSynthesis.getVoices();
  const matched = pickBestSystemVoice(profile, voices);
  if (matched) utterance.voice = matched;

  utterance.pitch = profile.pitch;
  utterance.rate = profile.rate;
  utterance.volume = 0.95;

  utterance.onstart = () => onStart?.();
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking(): void {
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
    (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
      .SpeechRecognition ||
    (window as unknown as { webkitSpeechRecognition?: new () => unknown })
      .webkitSpeechRecognition;

  if (!SpeechRec) {
    onError('Voice input is not supported in this browser. You can still type freely or use voice playback!');
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognition = new SpeechRec() as any;
  recognition.lang = 'en-US';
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
    onError(event?.error === 'not-allowed' ? 'Microphone permission was denied.' : 'Could not hear audio clearly.');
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
