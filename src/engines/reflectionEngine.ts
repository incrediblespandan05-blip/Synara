import { EmotionalTone, MemoryItem, Message, ReflectionInsight } from '../types/companion';

interface ThemeDefinition {
  id: string;
  theme: string;
  keywords: string[];
  tone: EmotionalTone;
  observation: string;
  progressNote: string;
  gentlePrompt: string;
}

const THEME_DEFINITIONS: ThemeDefinition[] = [
  {
    id: 'theme_social_spaces',
    theme: 'Navigating crowded spaces (like school)',
    keywords: ['school', 'lunch', 'hallway', 'class', 'crowd', 'around people', 'left out'],
    tone: 'lonely',
    observation:
      'You often notice how draining it can be to feel invisible in places where everyone else seems paired up.',
    progressNote:
      'Putting that feeling into words—instead of just swallowing it—shows real self-awareness.',
    gentlePrompt:
      'Was there even one brief moment this week where a space felt slightly less tense?',
  },
  {
    id: 'theme_quiet_strength',
    theme: 'Opening up & naming feelings',
    keywords: ['feel', 'honest', 'admit', 'never told', 'hard to say', 'express'],
    tone: 'reflective',
    observation:
      'You’ve been practicing saying the quiet parts out loud rather than carrying them completely alone.',
    progressNote:
      'Each time you name what hurts or feels heavy, it becomes a little easier to untangle.',
    gentlePrompt:
      'What feels most relieving to finally say out loud without having to "fix" it right away?',
  },
  {
    id: 'theme_overwhelm',
    theme: 'Carrying too much at once',
    keywords: ['overwhelmed', 'tired', 'exhausted', 'pressure', 'too much', 'stressed'],
    tone: 'overwhelmed',
    observation:
      'When expectations stack up, your energy drops fast—not because you’re weak, but because you’ve been holding a lot.',
    progressNote:
      'Noticing when you’re overloaded is the first step to giving yourself permission to pause.',
    gentlePrompt:
      'If you could set down just one thing for the next hour, what would feel lightest to drop?',
  },
  {
    id: 'theme_connection_steps',
    theme: 'Small steps toward people',
    keywords: ['talked', 'smiled', 'texted', 'said hi', 'sat near', 'tried', 'better'],
    tone: 'hopeful',
    observation:
      'You’ve shown moments of quiet courage—even tiny interactions count when social things feel daunting.',
    progressNote:
      'Recognizing small wins helps retrain your mind to see that connection is possible at your own pace.',
    gentlePrompt:
      'What made that small moment feel doable, and how did you feel right afterward?',
  },
];

export function generateReflectionInsights(
  messages: Message[],
  memories: MemoryItem[]
): ReflectionInsight[] {
  const userTexts = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.content.toLowerCase());
  const memoryTexts = memories
    .filter((m) => m.approved)
    .map((m) => `${m.title} ${m.content}`.toLowerCase());

  const corpus = [...userTexts, ...memoryTexts];
  const insights: ReflectionInsight[] = [];

  for (const def of THEME_DEFINITIONS) {
    let occurrences = 0;
    for (const text of corpus) {
      if (def.keywords.some((kw) => text.includes(kw))) {
        occurrences += 1;
      }
    }
    if (occurrences > 0) {
      insights.push({
        id: def.id,
        theme: def.theme,
        observation: def.observation,
        progressNote: def.progressNote,
        gentlePrompt: def.gentlePrompt,
        occurrences,
        tone: def.tone,
      });
    }
  }

  return insights.sort((a, b) => b.occurrences - a.occurrences);
}
