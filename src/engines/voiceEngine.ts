import { VoiceProfile } from '../types/companion';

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
    preferredVoiceKeywords: [
      'sonia',
      'libby',
      'google uk english female',
      'serena',
      'kate',
      'hazel',
      'en-gb',
    ],
    sampleLine:
      'Take your time. There is no need to rush through what is on your mind.',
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
    preferredVoiceKeywords: [
      'libby',
      'sonia',
      'hazel',
      'google uk english female',
      'en-gb',
    ],
    sampleLine:
      'Let us look at one piece at a time so everything feels a little clearer.',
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
    preferredVoiceKeywords: [
      'aria',
      'ava',
      'jenny',
      'samantha',
      'google us english',
      'zira',
    ],
    sampleLine:
      'I appreciate you sharing that openly. Even quiet progress is still progress.',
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
    sampleLine:
      'You do not have to filter your thoughts here; speak however feels natural.',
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
    sampleLine:
      'We can talk about something specific, or simply wander through your day.',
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
    sampleLine:
      'Carrying that quietly around other people can be genuinely exhausting.',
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
    sampleLine:
      'Notice how clearly you just articulated what has been weighing on you.',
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
    sampleLine:
      'The day is behind you now. Let your thoughts settle at their own pace.',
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
    preferredVoiceKeywords: [
      'ryan',
      'oliver',
      'google uk english male',
      'george',
      'arthur',
      'daniel',
      'david',
    ],
    sampleLine:
      'Take a breath. Whatever today brought, we can unpack it calmly together.',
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
    preferredVoiceKeywords: [
      'thomas',
      'george',
      'google uk english male',
      'daniel',
      'mark',
    ],
    sampleLine:
      'It sounds as though you are beginning to notice what drains your energy.',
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
    preferredVoiceKeywords: [
      'andrew',
      'guy',
      'brian',
      'christopher',
      'david',
      'mark',
    ],
    sampleLine:
      'I hear you. You do not have to work through all of this on your own.',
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
    preferredVoiceKeywords: [
      'ryan',
      'alfie',
      'google uk english male',
      'george',
      'daniel',
    ],
    sampleLine:
      'Feeling disconnected in a crowded room is a very real kind of quiet.',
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
    sampleLine:
      'I am listening. Say it however it comes to mind.',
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
    sampleLine:
      'Showing up and speaking honestly takes more courage than people realize.',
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
    sampleLine:
      'That sounds like a genuine step forward. How did it feel afterward?',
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
    sampleLine:
      'No big agenda—just glad to spend a few quiet minutes talking with you.',
  },
];

const KNOWN_FEMALE_NAMES =
  /\b(female|zira|hazel|susan|aria|jenny|sonia|libby|samantha|ava|emma|clara|sara|michelle|victoria|moira|fiona|karen|serena|kate|tessa|natasha|catherine|maisie|emily|martha|allison|veena)\b/i;

const KNOWN_MALE_NAMES =
  /\b(male|david|mark|george|daniel|guy|ryan|andrew|brian|christopher|oliver|arthur|thomas|alfie|connor|william|lee|eric|steffan|jacob|liam|alex|tom|roger|aaron|fred|simon|davis|jason|tony)\b/i;

export function getVoiceProfile(id: string): VoiceProfile {
  return VOICE_PROFILES.find((v) => v.id === id) ?? VOICE_PROFILES[0];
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

  // Strict gender enforcement so male voices NEVER fall back to female voices when a male voice exists
  if (profile.gender === 'male') {
    if (looksMale) score += 200;
    if (looksFemale) score -= 500;
  } else {
    if (looksFemale) score += 200;
    if (looksMale) score -= 500;
  }

  // Prefer modern neural/natural/online voices over legacy SAPI voices
  if (name.includes('natural') || name.includes('online')) score += 45;
  if (name.includes('google')) score += 30;
  if (name.includes('enhanced') || name.includes('premium')) score += 25;

  // Match profile accent/voice keywords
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

let activePlaybackToken = 0;

/**
 * Splits a response into natural sentences/clauses so speech synthesis
 * breathes between thoughts instead of rushing in a flat robotic monotone.
 */
function splitIntoPhrases(text: string): string[] {
  const clean = text
    .replace(/\*\*/g, '')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/\n+/g, '. ');

  const raw = clean.match(/[^.!?]+[.!?]*/g) ?? [clean];
  return raw.map((s) => s.trim()).filter((s) => s.length > 0);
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
  const token = ++activePlaybackToken;
  const profile = getVoiceProfile(voiceId);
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

    // If the device truly has no male voice installed, gently lower pitch to masculine register
    const basePitch =
      profile.gender === 'male' && !genderMatched
        ? Math.min(profile.pitch, 0.78)
        : profile.pitch;

    // Slight natural prosody variation per sentence so it feels calm & emotionally present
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
        // Gentle human breath pause between sentences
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

export function stopSpeaking(): void {
  activePlaybackToken += 1;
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
