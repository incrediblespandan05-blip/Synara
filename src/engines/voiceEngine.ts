import { LLMSettings, VoiceProfile } from '../types/companion';

export const VOICE_PROFILES: VoiceProfile[] = [
  // 8 Female Voices — Natural, Warm English Accents
  {
    id: 'f-clara',
    name: 'Clara',
    gender: 'female',
    roleTitle: 'British English · Calm & Poised',
    warmthTag: 'UK Warmth',
    description: 'Clear, unhurried British cadence with natural warmth and composure.',
    pitch: 1.0,
    rate: 0.94,
    preferredVoiceKeywords: ['sonia', 'libby', 'google uk english female', 'serena', 'kate', 'hazel', 'en-gb'],
    sampleLine: 'Take your time. There is no need to rush through what is on your mind.',
    openaiVoice: 'sage',
    elevenLabsVoiceId: 'Xb7hH8MSUJpSbSDYk0k2', // Alice (British, confident & warm)
    toneInstruction: 'Speak in a calm, warm, unhurried British English female voice with gentle emotional presence.',
  },
  {
    id: 'f-elena',
    name: 'Elena',
    gender: 'female',
    roleTitle: 'Modern RP · Thoughtful',
    warmthTag: 'Articulate',
    description: 'Measured, articulate London English suited for reflective conversation.',
    pitch: 0.98,
    rate: 0.93,
    preferredVoiceKeywords: ['libby', 'sonia', 'hazel', 'google uk english female', 'en-gb'],
    sampleLine: 'Let us look at one piece at a time so everything feels a little clearer.',
    openaiVoice: 'shimmer',
    elevenLabsVoiceId: 'XB0fDUnXU5powFXDhCwa', // Charlotte (warm, reflective)
    toneInstruction: 'Speak in an articulate, thoughtful British English female voice—composed, patient, and empathetic.',
  },
  {
    id: 'f-maya',
    name: 'Maya',
    gender: 'female',
    roleTitle: 'North American · Warm & Clear',
    warmthTag: 'Encouraging',
    description: 'Natural, conversational American English with steady, genuine warmth.',
    pitch: 1.02,
    rate: 0.96,
    preferredVoiceKeywords: ['aria', 'ava', 'jenny', 'samantha', 'google us english', 'zira'],
    sampleLine: 'I appreciate you sharing that openly. Even quiet progress is still progress.',
    openaiVoice: 'nova',
    elevenLabsVoiceId: 'EXAVITQu4vr4xnSDxMaL', // Sarah / Bella (soft, warm)
    toneInstruction: 'Speak in a warm, natural North American female voice—kind, steady, and genuinely encouraging.',
  },
  {
    id: 'f-nora',
    name: 'Nora',
    gender: 'female',
    roleTitle: 'Irish English · Gentle',
    warmthTag: 'Reassuring',
    description: 'Soft, melodic Irish-English tone that eases tension effortlessly.',
    pitch: 0.97,
    rate: 0.92,
    preferredVoiceKeywords: ['emily', 'moira', 'en-ie', 'fiona', 'hazel'],
    sampleLine: 'You do not have to filter your thoughts here; speak however feels natural.',
    openaiVoice: 'coral',
    elevenLabsVoiceId: 'LcfcDJNUP1GQjkzn1xUU', // Emily (calm, soft)
    toneInstruction: 'Speak in a soft, reassuring Irish-English female voice with gentle, unhurried warmth.',
  },
  {
    id: 'f-aria',
    name: 'Aria',
    gender: 'female',
    roleTitle: 'Australian English · Easygoing',
    warmthTag: 'Conversational',
    description: 'Relaxed, approachable Australian English for everyday conversation.',
    pitch: 1.01,
    rate: 0.97,
    preferredVoiceKeywords: ['natasha', 'karen', 'catherine', 'en-au'],
    sampleLine: 'We can talk about something specific, or simply wander through your day.',
    openaiVoice: 'alloy',
    elevenLabsVoiceId: 'XrExE9yKIg1WjnnlVkGX', // Matilda (warm, conversational)
    toneInstruction: 'Speak in a relaxed, natural Australian English female voice—friendly, grounded, never scripted.',
  },
  {
    id: 'f-sienna',
    name: 'Sienna',
    gender: 'female',
    roleTitle: 'British English · Grounded',
    warmthTag: 'Composed',
    description: 'Rich, steady British tone that holds space calmly without rushing.',
    pitch: 0.95,
    rate: 0.92,
    preferredVoiceKeywords: ['maisie', 'sonia', 'kate', 'martha', 'en-gb'],
    sampleLine: 'Carrying that quietly around other people can be genuinely exhausting.',
    openaiVoice: 'sage',
    elevenLabsVoiceId: 'ThT5KcBeYPX3keUQqHPh', // Dorothy (pleasant, British)
    toneInstruction: 'Speak in a grounded, rich British English female voice with deep empathy and quiet steadiness.',
  },
  {
    id: 'f-iris',
    name: 'Iris',
    gender: 'female',
    roleTitle: 'Canadian English · Crisp',
    warmthTag: 'Clarifying',
    description: 'Clean, attentive pacing that helps untangle complex thoughts.',
    pitch: 1.0,
    rate: 0.95,
    preferredVoiceKeywords: ['clara', 'emma', 'jenny', 'en-ca'],
    sampleLine: 'Notice how clearly you just articulated what has been weighing on you.',
    openaiVoice: 'shimmer',
    elevenLabsVoiceId: '21m00Tcm4TlvDq8ikWAM', // Rachel (clear, calm)
    toneInstruction: 'Speak in a clear, attentive Canadian English female voice—supportive, lucid, and calm.',
  },
  {
    id: 'f-lyra',
    name: 'Lyra',
    gender: 'female',
    roleTitle: 'British English · Evening Calm',
    warmthTag: 'Soothing',
    description: 'Gentle, unhurried British delivery ideal for winding down.',
    pitch: 0.99,
    rate: 0.9,
    preferredVoiceKeywords: ['serena', 'libby', 'sonia', 'en-gb'],
    sampleLine: 'The day is behind you now. Let your thoughts settle at their own pace.',
    openaiVoice: 'coral',
    elevenLabsVoiceId: 'pFZP5JQG7iQjIQuC4Bku', // Lily (velvety British)
    toneInstruction: 'Speak in a soothing, unhurried British English female voice ideal for a quiet evening conversation.',
  },

  // 8 Male Voices — Natural, Warm English Accents
  {
    id: 'm-julian',
    name: 'Julian',
    gender: 'male',
    roleTitle: 'British English · Composed',
    warmthTag: 'UK Grounded',
    description: 'Warm, articulate British English with a calm, reassuring cadence.',
    pitch: 0.9,
    rate: 0.93,
    preferredVoiceKeywords: ['ryan', 'oliver', 'google uk english male', 'george', 'arthur', 'daniel', 'david'],
    sampleLine: 'Take a breath. Whatever today brought, we can unpack it calmly together.',
    openaiVoice: 'fable',
    elevenLabsVoiceId: 'onwK4e9ZLuTAKqWW03F9', // Daniel (deep, warm British)
    toneInstruction: 'Speak in a calm, composed British English male voice with warm, reassuring presence.',
  },
  {
    id: 'm-owen',
    name: 'Owen',
    gender: 'male',
    roleTitle: 'Modern RP · Thoughtful',
    warmthTag: 'Perspective',
    description: 'Balanced London English suited for clear, honest reflection.',
    pitch: 0.88,
    rate: 0.94,
    preferredVoiceKeywords: ['thomas', 'george', 'google uk english male', 'daniel', 'mark'],
    sampleLine: 'It sounds as though you are beginning to notice what drains your energy.',
    openaiVoice: 'ballad',
    elevenLabsVoiceId: 'JBFqnCBsd6RMkjVDRZzb', // George (warm, raspy British)
    toneInstruction: 'Speak in a thoughtful, articulate British English male voice—patient, perceptive, and grounded.',
  },
  {
    id: 'm-liam',
    name: 'Liam',
    gender: 'male',
    roleTitle: 'North American · Warm',
    warmthTag: 'Steady Friend',
    description: 'Approachable, natural American English without stiffness.',
    pitch: 0.91,
    rate: 0.95,
    preferredVoiceKeywords: ['andrew', 'guy', 'brian', 'christopher', 'david', 'mark'],
    sampleLine: 'I hear you. You do not have to work through all of this on your own.',
    openaiVoice: 'echo',
    elevenLabsVoiceId: 'TX3LPaxmHKxFdv7VOQHJ', // Liam (friendly, articulate)
    toneInstruction: 'Speak in a warm, brotherly North American male voice—natural, empathetic, never corporate.',
  },
  {
    id: 'm-theo',
    name: 'Theo',
    gender: 'male',
    roleTitle: 'British English · Candid',
    warmthTag: 'Natural',
    description: 'Conversational, understated British voice—never scripted or stiff.',
    pitch: 0.92,
    rate: 0.96,
    preferredVoiceKeywords: ['ryan', 'alfie', 'google uk english male', 'george', 'daniel'],
    sampleLine: 'Feeling disconnected in a crowded room is a very real kind of quiet.',
    openaiVoice: 'ash',
    elevenLabsVoiceId: 'N2lVS1w4EtoT3dr4eOWO', // Callum (grounded, conversational)
    toneInstruction: 'Speak in an understated, candid British English male voice—genuine, calm, and relatable.',
  },
  {
    id: 'm-noah',
    name: 'Noah',
    gender: 'male',
    roleTitle: 'Irish English · Attentive',
    warmthTag: 'Patient',
    description: 'Soft-spoken, patient Irish-English tone that leaves room to think.',
    pitch: 0.89,
    rate: 0.91,
    preferredVoiceKeywords: ['connor', 'en-ie', 'daniel', 'george'],
    sampleLine: 'I am listening. Say it however it comes to mind.',
    openaiVoice: 'echo',
    elevenLabsVoiceId: 'ErXwobaYiN019PkySvjV', // Antoni (soft, well-rounded)
    toneInstruction: 'Speak in a soft-spoken, patient Irish-English male voice that leaves comfortable breathing room.',
  },
  {
    id: 'm-marcus',
    name: 'Marcus',
    gender: 'male',
    roleTitle: 'Australian English · Steady',
    warmthTag: 'Encouraging',
    description: 'Warm, grounded Australian English with quiet confidence.',
    pitch: 0.86,
    rate: 0.94,
    preferredVoiceKeywords: ['william', 'lee', 'en-au', 'david'],
    sampleLine: 'Showing up and speaking honestly takes more courage than people realize.',
    openaiVoice: 'onyx',
    elevenLabsVoiceId: 'IKne3meq5aSn9XLyUdCD', // Charlie (natural Australian)
    toneInstruction: 'Speak in a warm, grounded Australian English male voice with quiet encouragement.',
  },
  {
    id: 'm-leo',
    name: 'Leo',
    gender: 'male',
    roleTitle: 'North American · Light',
    warmthTag: 'Conversational',
    description: 'Easy, clear American English for lighter chats and small wins.',
    pitch: 0.94,
    rate: 0.97,
    preferredVoiceKeywords: ['eric', 'steffan', 'jacob', 'mark', 'david'],
    sampleLine: 'That sounds like a genuine step forward. How did it feel afterward?',
    openaiVoice: 'ash',
    elevenLabsVoiceId: 'nPczCjzI2devNBz1zQrb', // Brian (deep, comforting)
    toneInstruction: 'Speak in an easygoing, clear North American male voice—warm and encouraging without hype.',
  },
  {
    id: 'm-ethan',
    name: 'Ethan',
    gender: 'male',
    roleTitle: 'Canadian English · Relaxed',
    warmthTag: 'Low-Pressure',
    description: 'Calm, unforced Canadian English for easy everyday company.',
    pitch: 0.9,
    rate: 0.95,
    preferredVoiceKeywords: ['liam', 'andrew', 'en-ca', 'daniel', 'david'],
    sampleLine: 'No big agenda—just glad to spend a few quiet minutes talking with you.',
    openaiVoice: 'fable',
    elevenLabsVoiceId: 'pNInz6obpgDQGcFmaJgB', // Adam (steady, warm)
    toneInstruction: 'Speak in a relaxed, low-pressure Canadian English male voice—steady and comfortable.',
  },
];

const KNOWN_FEMALE_NAMES =
  /\b(female|zira|hazel|susan|aria|jenny|sonia|libby|samantha|ava|emma|clara|sara|michelle|victoria|moira|fiona|karen|serena|kate|tessa|natasha|catherine|maisie|emily|martha|allison|veena)\b/i;

const KNOWN_MALE_NAMES =
  /\b(male|david|mark|george|daniel|guy|ryan|andrew|brian|christopher|oliver|arthur|thomas|alfie|connor|william|lee|eric|steffan|jacob|liam|alex|tom|roger|aaron|fred|simon|davis|jason|tony)\b/i;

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

async function speakWithOpenAI(
  text: string,
  profile: VoiceProfile,
  apiKey: string,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): Promise<boolean> {
  try {
    const res = await fetch('https://api.openai.com/v1/audio/speech', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini-tts',
        voice: profile.openaiVoice,
        input: cleanTextForSpeech(text),
        instructions: profile.toneInstruction,
        response_format: 'mp3',
      }),
    });

    if (!res.ok || token !== activePlaybackToken) return false;
    const blob = await res.blob();
    if (token !== activePlaybackToken) return false;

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

async function speakWithElevenLabs(
  text: string,
  profile: VoiceProfile,
  apiKey: string,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): Promise<boolean> {
  try {
    const url = `https://api.elevenlabs.io/v1/text-to-speech/${profile.elevenLabsVoiceId}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'xi-api-key': apiKey,
      },
      body: JSON.stringify({
        text: cleanTextForSpeech(text),
        model_id: 'eleven_flash_v2_5',
        voice_settings: {
          stability: 0.58,
          similarity_boost: 0.78,
          style: 0.25,
          use_speaker_boost: true,
        },
      }),
    });

    if (!res.ok || token !== activePlaybackToken) return false;
    const blob = await res.blob();
    if (token !== activePlaybackToken) return false;

    const audioUrl = URL.createObjectURL(blob);
    activeAudioUrl = audioUrl;
    const audio = new Audio(audioUrl);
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

function scoreSystemVoice(
  sysVoice: SpeechSynthesisVoice,
  profile: VoiceProfile
): number {
  const name = sysVoice.name.toLowerCase();
  const lang = sysVoice.lang.toLowerCase();

  if (!lang.startsWith('en')) return -1000;

  let score = 0;
  const looksFemale = KNOWN_FEMALE_NAMES.test(name);
  const looksMale = KNOWN_MALE_NAMES.test(name);

  if (profile.gender === 'male') {
    if (looksMale) score += 200;
    if (looksFemale) score -= 500;
  } else {
    if (looksFemale) score += 200;
    if (looksMale) score -= 500;
  }

  if (name.includes('natural') || name.includes('online')) score += 45;
  if (name.includes('google')) score += 30;
  if (name.includes('enhanced') || name.includes('premium')) score += 25;

  profile.preferredVoiceKeywords.forEach((kw, idx) => {
    if (name.includes(kw) || lang.includes(kw)) {
      score += 28 - idx * 2;
    }
  });

  return score;
}

function pickBestSystemVoice(
  profile: VoiceProfile,
  available: SpeechSynthesisVoice[]
): { voice: SpeechSynthesisVoice | null; genderMatched: boolean } {
  if (available.length === 0) return { voice: null, genderMatched: false };

  const ranked = [...available]
    .map((v) => ({ v, score: scoreSystemVoice(v, profile) }))
    .sort((a, b) => b.score - a.score);

  const best = ranked[0];
  if (!best) return { voice: available[0], genderMatched: false };

  const bestName = best.v.name.toLowerCase();
  const genderMatched =
    profile.gender === 'male'
      ? KNOWN_MALE_NAMES.test(bestName)
      : KNOWN_FEMALE_NAMES.test(bestName);

  return { voice: best.v, genderMatched };
}

function splitIntoPhrases(text: string): string[] {
  const clean = cleanTextForSpeech(text);
  const raw = clean.match(/[^.!?]+[.!?]*/g) ?? [clean];
  return raw.map((s) => s.trim()).filter((s) => s.length > 0);
}

function speakWithBrowser(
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

  const phrases = splitIntoPhrases(text);
  if (phrases.length === 0) {
    onEnd?.();
    return;
  }

  const speakPhraseAt = (index: number, voices: SpeechSynthesisVoice[]) => {
    if (token !== activePlaybackToken || index >= phrases.length) {
      if (token === activePlaybackToken) onEnd?.();
      return;
    }

    const phrase = phrases[index];
    const utterance = new SpeechSynthesisUtterance(phrase);
    const { voice: matched, genderMatched } = pickBestSystemVoice(profile, voices);

    if (matched) {
      utterance.voice = matched;
      utterance.lang = matched.lang;
    } else {
      utterance.lang = 'en-GB';
    }

    const basePitch =
      profile.gender === 'male' && !genderMatched
        ? Math.min(profile.pitch, 0.78)
        : profile.pitch;

    const isQuestion = phrase.endsWith('?');
    utterance.pitch = isQuestion ? Math.min(basePitch + 0.03, 1.15) : basePitch;
    utterance.rate = phrase.length > 90 ? profile.rate * 0.97 : profile.rate;
    utterance.volume = 0.95;

    if (index === 0) {
      utterance.onstart = () => {
        if (token === activePlaybackToken) onStart?.();
      };
    }

    utterance.onend = () => {
      if (token !== activePlaybackToken) return;
      if (index + 1 < phrases.length) {
        setTimeout(() => speakPhraseAt(index + 1, voices), 170);
      } else {
        onEnd?.();
      }
    };

    utterance.onerror = () => {
      if (token === activePlaybackToken) onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
  };

  const startAll = () => {
    const voices = window.speechSynthesis.getVoices();
    speakPhraseAt(0, voices);
  };

  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.onvoiceschanged = null;
      startAll();
    };
  } else {
    startAll();
  }
}

export async function speakText(
  text: string,
  voiceId: string,
  onStart?: () => void,
  onEnd?: () => void,
  settings?: Pick<LLMSettings, 'voiceProvider' | 'voiceApiKey' | 'provider' | 'apiKey'>
): Promise<void> {
  stopSpeaking();
  const token = ++activePlaybackToken;
  const profile = getVoiceProfile(voiceId);

  const voiceProvider = settings?.voiceProvider ?? 'browser';
  const effectiveOpenAIKey =
    settings?.voiceApiKey?.trim() ||
    (settings?.provider === 'openai' ? settings.apiKey.trim() : '');

  if (voiceProvider === 'openai' && effectiveOpenAIKey) {
    const ok = await speakWithOpenAI(
      text,
      profile,
      effectiveOpenAIKey,
      token,
      onStart,
      onEnd
    );
    if (ok) return;
  }

  if (voiceProvider === 'elevenlabs' && settings?.voiceApiKey?.trim()) {
    const ok = await speakWithElevenLabs(
      text,
      profile,
      settings.voiceApiKey.trim(),
      token,
      onStart,
      onEnd
    );
    if (ok) return;
  }

  speakWithBrowser(text, profile, token, onStart, onEnd);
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
