import {
  ConversationIntent,
  EmotionalSignal,
  EmotionalTone,
  Message,
  ToneShift,
} from '../types/companion';

const TONE_LEXICON: Record<EmotionalTone, string[]> = {
  lonely: [
    'alone',
    'lonely',
    'no friends',
    'left out',
    'invisible',
    'nobody',
    'no one',
    'by myself',
    'isolated',
    'ignored',
    'quiet',
    'sit alone',
    'empty',
  ],
  overwhelmed: [
    'overwhelmed',
    'too much',
    'exhausted',
    'drained',
    'burnout',
    'can\'t keep up',
    'drowning',
    'heavy',
    'tired of',
    'stressed',
    'pressure',
    'pile up',
  ],
  anxious: [
    'anxious',
    'nervous',
    'worried',
    'scared',
    'awkward',
    'panic',
    'overthinking',
    'what if',
    'judging',
    'school',
    'hallway',
    'lunch',
    'crowd',
    'social',
  ],
  frustrated: [
    'annoyed',
    'angry',
    'frustrated',
    'unfair',
    'mad',
    'sick of',
    'hate',
    'stupid',
    'irritated',
  ],
  hopeful: [
    'better',
    'tried',
    'hopeful',
    'relieved',
    'smiled',
    'actually',
    'good',
    'proud',
    'helped',
    'talked to',
    'excited',
    'looking forward',
  ],
  calm: [
    'calm',
    'peaceful',
    'okay',
    'fine',
    'relaxed',
    'chill',
    'steady',
    'breathe',
  ],
  reflective: [
    'wonder',
    'realize',
    'noticed',
    'thinking about',
    'pattern',
    'always',
    'maybe',
    'feel like',
    'why do i',
  ],
  uncertain: [
    'don\'t know',
    'confused',
    'not sure',
    'weird',
    'mixed',
    'hard to explain',
    'numb',
    'idk',
  ],
};

const TONE_WEIGHT: Record<EmotionalTone, number> = {
  calm: 1,
  hopeful: 1,
  reflective: 2,
  uncertain: 2,
  anxious: 3,
  frustrated: 3,
  lonely: 4,
  overwhelmed: 4,
};

function detectIntent(text: string): ConversationIntent {
  const lower = text.toLowerCase();
  if (/(what should i|do you think|advice|how do i|any idea|\?)/.test(lower)) {
    return 'asking_perspective';
  }
  if (/(i did it|went well|finally|proud|talked to|actually smiled|small win)/.test(lower)) {
    return 'sharing_win';
  }
  if (/(stuck|don't know what to|can't figure|going in circles)/.test(lower)) {
    return 'feeling_stuck';
  }
  if (/(just wanted to talk|bored|hey|hi |hello|hang out|keep me company)/.test(lower)) {
    return 'seeking_company';
  }
  if (/(today|yesterday|at school|happened|class|lunch|someone said)/.test(lower)) {
    return 'processing_experience';
  }
  if (text.length > 140 || /(ugh|tired|so much|can't stand|hate)/.test(lower)) {
    return 'venting';
  }
  return 'casual_chat';
}

function buildTentativeObservation(
  primary: EmotionalTone,
  keywords: string[],
  intent: ConversationIntent
): string {
  const hasSchoolContext = keywords.some((k) =>
    ['school', 'hallway', 'lunch', 'class', 'crowd'].includes(k)
  );

  switch (primary) {
    case 'lonely':
      return hasSchoolContext
        ? 'It sounds like being surrounded by people at school while feeling disconnected inside might feel especially heavy.'
        : 'It sounds like there’s a real ache of wanting someone to genuinely see and hear you.';
    case 'overwhelmed':
      return 'It sounds like you’ve been carrying a lot at once, and your mind might be asking for a little breathing room.';
    case 'anxious':
      return 'It sounds like social moments or expectations might be stirring up a lot of tension right now.';
    case 'frustrated':
      return 'It sounds like something has been rubbing up against what matters to you, and it makes sense that you feel worn down by it.';
    case 'hopeful':
      return 'It sounds like there’s a small pocket of lightness or movement here, even if things still take effort.';
    case 'reflective':
      return 'It sounds like you’re stepping back and trying to make sense of what’s been going on beneath the surface.';
    case 'uncertain':
      return 'It sounds like the feelings here are tangled or hard to put a single label on—and that’s completely okay.';
    case 'calm':
    default:
      return intent === 'seeking_company'
        ? 'It sounds like you’re just looking for an easy, comfortable space to talk without pressure.'
        : 'It sounds like things feel relatively steady right now, with room to explore whatever is on your mind.';
  }
}

export function analyzeConversationIntelligence(
  userText: string,
  history: Message[]
): EmotionalSignal {
  const lower = userText.toLowerCase();
  const scores: Record<EmotionalTone, number> = {
    lonely: 0,
    overwhelmed: 0,
    anxious: 0,
    frustrated: 0,
    reflective: 0,
    hopeful: 0,
    calm: 0,
    uncertain: 0,
  };
  const matchedKeywords: string[] = [];

  (Object.keys(TONE_LEXICON) as EmotionalTone[]).forEach((tone) => {
    for (const phrase of TONE_LEXICON[tone]) {
      if (lower.includes(phrase)) {
        scores[tone] += 1;
        if (!matchedKeywords.includes(phrase)) {
          matchedKeywords.push(phrase);
        }
      }
    }
  });

  const sorted = (Object.keys(scores) as EmotionalTone[]).sort(
    (a, b) => scores[b] - scores[a]
  );

  const primaryTone: EmotionalTone =
    scores[sorted[0]] > 0 ? sorted[0] : userText.length > 100 ? 'reflective' : 'calm';
  const secondaryTone: EmotionalTone | undefined =
    scores[sorted[1]] > 0 && sorted[1] !== primaryTone ? sorted[1] : undefined;

  const intent = detectIntent(userText);

  // Determine tone shift compared to previous user message
  const prevUserMessages = history.filter((m) => m.role === 'user');
  const prevSignal = prevUserMessages[prevUserMessages.length - 1]?.signals;
  let toneShift: ToneShift = 'steady';

  if (prevSignal) {
    const prevWeight = TONE_WEIGHT[prevSignal.primaryTone];
    const currWeight = TONE_WEIGHT[primaryTone];
    if (currWeight < prevWeight) {
      toneShift = 'lighter';
    } else if (currWeight > prevWeight) {
      toneShift = 'heavier';
    } else if (userText.length > 120 && prevUserMessages[prevUserMessages.length - 1].content.length < 70) {
      toneShift = 'opening_up';
    }
  } else if (userText.length > 120) {
    toneShift = 'opening_up';
  }

  const totalHits = Object.values(scores).reduce((sum, n) => sum + n, 0);
  const intensity: EmotionalSignal['intensity'] =
    totalHits >= 3 || userText.length > 260
      ? 'heavy'
      : totalHits >= 1
      ? 'moderate'
      : 'soft';

  const tentativeObservation = buildTentativeObservation(
    primaryTone,
    matchedKeywords,
    intent
  );

  return {
    primaryTone,
    secondaryTone,
    intent,
    toneShift,
    intensity,
    nuanceKeywords: matchedKeywords.slice(0, 5),
    tentativeObservation,
  };
}

export function generateConversationTitle(
  firstMessage: string,
  signal: EmotionalSignal
): string {
  const lower = firstMessage.toLowerCase().trim();

  // Specific topic matches for crisp, accurate titles
  if (/\b(make friends|start a conversation|talk to people|approach someone)\b/i.test(lower)) {
    return 'Building New Connections';
  }
  if (/\b(school|class|lunch|hallway|campus|college)\b/i.test(lower)) {
    return 'Navigating School & Space';
  }
  if (/\b(exam|test|study|homework|assignment|deadline|grades)\b/i.test(lower)) {
    return 'Study & Focus Balance';
  }
  if (/\b(interview|job|career|work|boss|office)\b/i.test(lower)) {
    return 'Work & Career Thoughts';
  }
  if (/\b(sleep|night|overthinking|racing thoughts|midnight)\b/i.test(lower)) {
    return 'Late-Night Reflections';
  }
  if (/\b(good moment|win|happy|proud|excited|went well|smiled)\b/i.test(lower)) {
    return 'Sharing a Bright Moment';
  }
  if (/\b(reflect|thoughtful|prompt|perspective)\b/i.test(lower)) {
    return 'Thoughtful Reflection';
  }
  if (/\b(not good enough|compare|failure|hate myself|insecure)\b/i.test(lower)) {
    return 'Perspective & Self-Worth';
  }
  if (/\b(family|mom|dad|sister|brother|parents|home)\b/i.test(lower)) {
    return 'Family & Home';
  }
  if (/\b(friend|friends|crush|relationship|partner|breakup)\b/i.test(lower)) {
    return 'Relationships & Connection';
  }
  if (/\b(music|song|art|drawing|writing|book|movie|game|coding)\b/i.test(lower)) {
    return 'Creative Interests';
  }

  // Extract meaningful key words from the user's message if it's specific enough
  const stopWords = new Set([
    'i', 'me', 'my', 'myself', 'we', 'our', 'you', 'your', 'the', 'a', 'an',
    'and', 'or', 'but', 'if', 'is', 'am', 'are', 'was', 'were', 'be', 'been',
    'to', 'of', 'in', 'on', 'at', 'for', 'with', 'about', 'just', 'really',
    'very', 'so', 'too', 'feel', 'feeling', 'today', 'right', 'now', 'have',
    'has', 'had', 'do', 'did', 'that', 'this', 'it', 'something', 'anything',
    'want', 'like', 'love', 'need', 'can', 'could', 'would', 'should', 'how',
    'what', 'why', 'when', 'where', 'hey', 'hi', 'hello', 'looking', 'talk',
  ]);

  const keywords = lower
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  if (keywords.length >= 2) {
    const picked = keywords
      .slice(0, 3)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1));
    return picked.join(' ');
  }

  switch (signal.primaryTone) {
    case 'lonely':
      return 'Finding Connection';
    case 'overwhelmed':
      return 'Creating Breathing Room';
    case 'anxious':
      return 'Calming the Noise';
    case 'frustrated':
      return 'Working Through Friction';
    case 'hopeful':
      return 'Positive Momentum';
    case 'reflective':
      return 'Quiet Reflections';
    case 'uncertain':
      return 'Sorting Through Thoughts';
    case 'calm':
    default:
      return 'Open Conversation';
  }
}
