export type EmotionalTone =
  | 'lonely'
  | 'overwhelmed'
  | 'anxious'
  | 'frustrated'
  | 'reflective'
  | 'hopeful'
  | 'calm'
  | 'uncertain';

export type ConversationIntent =
  | 'venting'
  | 'seeking_company'
  | 'processing_experience'
  | 'asking_perspective'
  | 'sharing_win'
  | 'casual_chat'
  | 'feeling_stuck';

export type ToneShift = 'lighter' | 'heavier' | 'opening_up' | 'steady';

export interface EmotionalSignal {
  primaryTone: EmotionalTone;
  secondaryTone?: EmotionalTone;
  intent: ConversationIntent;
  toneShift: ToneShift;
  intensity: 'soft' | 'moderate' | 'heavy';
  nuanceKeywords: string[];
  tentativeObservation: string;
}

export type MemoryCategory = 'situation' | 'relationship' | 'feeling' | 'goal' | 'preference';

export interface MemoryItem {
  id: string;
  title: string;
  content: string;
  category: MemoryCategory;
  approved: boolean;
  active: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface MemoryCandidate {
  id: string;
  title: string;
  content: string;
  category: MemoryCategory;
  tags: string[];
  saved?: boolean;
  dismissed?: boolean;
}

export interface SafetyAssessment {
  level: 'safe' | 'gentle_boundary' | 'crisis_support';
  reason?: string;
  boundaryGuidance?: string;
}

export interface ReflectionInsight {
  id: string;
  theme: string;
  observation: string;
  progressNote: string;
  gentlePrompt: string;
  occurrences: number;
  tone: EmotionalTone;
}

export interface EngineTrace {
  intelligence: {
    intent: ConversationIntent;
    primaryTone: EmotionalTone;
    toneShift: ToneShift;
    intensity: string;
    observation: string;
  };
  memory: {
    retrievedCount: number;
    retrievedTitles: string[];
  };
  safety: {
    level: SafetyAssessment['level'];
    note: string;
  };
  reflection: {
    activeThemes: string[];
  };
  response: {
    listeningMode: string;
    realWorldNudge: boolean;
    provider: 'local-engine' | 'gemini' | 'openai';
  };
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  signals?: EmotionalSignal;
  memoryCandidate?: MemoryCandidate;
  safety?: SafetyAssessment;
  trace?: EngineTrace;
  voiceId?: string;
}

export interface ConversationThread {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: Message[];
}

export interface VoiceProfile {
  id: string;
  name: string;
  gender: 'female' | 'male';
  roleTitle: string;
  warmthTag: string;
  description: string;
  pitch: number;
  rate: number;
  preferredVoiceKeywords: string[];
  sampleLine: string;
  openaiVoice: 'alloy' | 'ash' | 'ballad' | 'coral' | 'echo' | 'fable' | 'nova' | 'onyx' | 'sage' | 'shimmer';
  elevenLabsVoiceId: string;
  toneInstruction: string;
}

export interface LLMSettings {
  provider: 'local' | 'gemini' | 'openai';
  apiKey: string;
  model: string;
  autoSpeakReplies: boolean;
  selectedVoiceId: string;
  voiceProvider: 'browser' | 'openai' | 'elevenlabs';
  voiceApiKey: string;
  autoApproveMemories: boolean;
  showEngineTrace: boolean;
}
