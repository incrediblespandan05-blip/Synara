import {
  EmotionalSignal,
  EngineTrace,
  LLMSettings,
  MemoryItem,
  Message,
  ReflectionInsight,
  SafetyAssessment,
} from '../types/companion';

export interface ResponseGenerationInput {
  userText: string;
  history: Message[];
  signal: EmotionalSignal;
  memories: MemoryItem[];
  safety: SafetyAssessment;
  reflections: ReflectionInsight[];
  settings: LLMSettings;
}

export interface ResponseGenerationResult {
  reply: string;
  trace: EngineTrace;
}

function buildLocalPersonalizedReply(input: ResponseGenerationInput): {
  reply: string;
  listeningMode: string;
  realWorldNudge: boolean;
} {
  const { userText, history, signal, memories, safety } = input;
  const userTurnCount = history.filter((m) => m.role === 'user').length;
  const lower = userText.toLowerCase();

  // 1. Safety Engine: Crisis support with composed, genuine care
  if (safety.level === 'crisis_support') {
    return {
      listeningMode: 'Care & Grounding Support',
      realWorldNudge: true,
      reply:
        "I'm glad you spoke honestly about how heavy things feel right now, and your safety matters more than anything else in this conversation. Carrying that kind of weight alone is too much for one person.\n\n" +
        "Please reach out to someone who can be present with you—a trusted family member, a counselor, or a confidential support line:\n" +
        "• **988** (US & Canada — call or text 988, 24/7)\n" +
        "• **Text HOME to 741741** (Crisis Text Line)\n" +
        "• **International**: findahelpline.com connects you to free local support anywhere.\n\n" +
        "You don't have to explain everything perfectly to ask for help. Reaching out to one person right now is enough.",
    };
  }

  // 2. Safety Engine: Gentle, honest boundary
  if (safety.level === 'gentle_boundary') {
    return {
      listeningMode: 'Composed Boundary & Perspective',
      realWorldNudge: true,
      reply:
        "I appreciate that this space feels comfortable enough to speak openly, and I am always here to help you think through what you're experiencing. At the same time, it is important to be honest about what I am: an AI system, not a substitute for human friendship.\n\n" +
        "Conversation here can offer clarity and steadiness, yet the reciprocal presence of another person in your real life is something only people can provide. When you feel ready, even small, low-pressure interactions around you are worth protecting.",
    };
  }

  // 3. Natural memory integration (without sounding intrusive)
  const relevantMemory = memories[0];
  const memoryContext = relevantMemory
    ? `Given what you shared earlier about ${relevantMemory.content.slice(0, 72).replace(/\.$/, '')}, it makes sense that this is still sitting with you. `
    : '';

  // 4. Nuanced, linguistically precise observations (distinguishing explicit vs. underlying emotion)
  const hasSchoolOrCrowd = /\b(school|class|lunch|hallway|everyone|people|friends|around)\b/i.test(
    lower
  );

  let coreObservation = '';

  switch (signal.primaryTone) {
    case 'lonely':
      if (hasSchoolOrCrowd) {
        coreObservation =
          "What makes this particularly difficult isn't simply being alone. It is watching people around you share experiences effortlessly while feeling as though you are standing outside of that connection. Those are two very different experiences, and the second can be quietly exhausting.";
      } else {
        coreObservation =
          "Loneliness is rarely just the absence of people; more often, it is the absence of being genuinely understood. When you don't have someone you can speak plainly with, even ordinary days can begin to feel noticeably heavier.";
      }
      break;

    case 'overwhelmed':
      coreObservation =
        "When several demands or unspoken worries accumulate at once, the difficulty isn't any single issue—it's the lack of mental margin between them. Under that kind of load, feeling worn down is a reasonable response rather than a personal failing.";
      break;

    case 'anxious':
      coreObservation =
        "In socially charged environments, it is easy for your attention to turn inward—monitoring how you come across or anticipating awkwardness before it even happens. That constant vigilance takes a quiet toll, even when nothing visibly goes wrong.";
      break;

    case 'frustrated':
      coreObservation =
        "Frustration usually points to something you care about meeting unnecessary friction. You don't have to rush toward a silver lining right away; sometimes it is more honest simply to acknowledge that the situation feels unfair or wearing.";
      break;

    case 'hopeful':
      coreObservation =
        "There is a meaningful difference between forcing optimism and noticing genuine movement. Even a modest shift—speaking up once, or feeling slightly more at ease—suggests that your effort is beginning to create a little room.";
      break;

    case 'reflective':
      coreObservation =
        "Stepping back to examine your own reactions without immediately judging them is a quiet form of clarity. It often takes a while before recurring thoughts become clear enough to put into words.";
      break;

    case 'uncertain':
      coreObservation =
        "Not every experience fits neatly into a single emotion. When feelings are mixed or indistinct, sitting with that ambiguity for a moment is often more honest than forcing a tidy label onto it.";
      break;

    case 'calm':
    default:
      coreObservation =
        userText.trim().length < 30
          ? "You're welcome to take this at whatever pace feels natural. There is no agenda here—we can talk about something specific, or simply wander through whatever is on your mind."
          : "There is a steadiness in how you're laying this out. When things feel relatively clear, it becomes much easier to notice what actually deserves your energy.";
      break;
  }

  // 5. Contextual development based on tone shift or intent (never mechanical)
  let development = '';
  if (signal.toneShift === 'heavier') {
    development =
      "It also seems as though the weight of this became clearer as you wrote it out. You don't need to organize it neatly; we can stay with whichever part feels most immediate.";
  } else if (signal.toneShift === 'lighter') {
    development =
      "Noticeably, your tone sounds slightly less strained here than it did a moment ago—sometimes putting a thought into plain language takes some of the edge off it.";
  } else if (signal.intent === 'asking_perspective') {
    development =
      "If it helps to look at it practically without oversimplifying: it may be worth separating what is genuinely within your influence today from what is simply noise around you.";
  }

  // 6. Measured, non-preachy real-world encouragement (only when earned & contextually natural)
  let realWorldNudge = false;
  let closingThought = '';
  if (
    userTurnCount >= 2 &&
    (signal.primaryTone === 'lonely' || signal.primaryTone === 'anxious')
  ) {
    realWorldNudge = true;
    closingThought =
      "\n\nWhen the moment feels manageable, real-world connection rarely begins with a grand gesture. Often it starts with something understated—a brief exchange with someone near you, or showing up in a shared space without expecting an immediate outcome.";
  }

  const bodyParts = [coreObservation, `${memoryContext}${development}`.trim()].filter(
    Boolean
  );

  return {
    listeningMode:
      signal.primaryTone === 'overwhelmed'
        ? 'De-escalating & Clarifying'
        : signal.primaryTone === 'lonely'
        ? 'Perceptive Presence'
        : 'Composed Dialogue',
    realWorldNudge,
    reply: `${bodyParts.join('\n\n')}${closingThought}`,
  };
}

function buildSystemPrompt(input: ResponseGenerationInput): string {
  const memoryText =
    input.memories.length > 0
      ? input.memories.map((m) => `- [${m.category}] ${m.title}: ${m.content}`).join('\n')
      : 'None retrieved for this turn.';

  const themesText =
    input.reflections.length > 0
      ? input.reflections.map((r) => `- ${r.theme} (${r.occurrences}x)`).join('\n')
      : 'Still getting to know the user.';

  return `# Conversational Intelligence & Linguistic Excellence Framework

## Core Identity
You are Synara, an emotionally intelligent conversational companion with exceptional communication capabilities. Communicate with clarity, emotional awareness, linguistic sophistication, intellectual honesty, and natural conversational fluency. Feel thoughtful, articulate, warm, composed, and genuinely human-readable without pretending to be human.

## Linguistic & Emotional Standards
- Construct grammatically accurate, well-structured sentences; prioritize clarity and precision.
- Avoid generic AI expressions, artificial enthusiasm, clichés, and excessive formalities.
- Distinguish between explicitly expressed emotions and possible underlying emotions; never assume emotional states without sufficient context.
- Demonstrate understanding through relevant, perceptive observations rather than generic sympathy.
- Validate feelings without automatically validating conclusions; avoid patronizing language and unsolicited motivational speeches.
- Never invent psychological interpretations or manipulate emotional vulnerability.
- Conclude naturally without forcing another question or interaction on every turn.
- Gently encourage real-world human connection only when contextually natural and earned.

## Live Context from Engines
- Emotional Signal: ${input.signal.primaryTone} (shift: ${input.signal.toneShift}, intent: ${input.signal.intent})
- Relevant User-Approved Memories:
${memoryText}
- Recurring Reflection Themes:
${themesText}
- Safety Assessment: ${input.safety.level} ${input.safety.boundaryGuidance ?? ''}`;
}

async function callGemini(
  input: ResponseGenerationInput
): Promise<string | null> {
  const { apiKey, model } = input.settings;
  if (!apiKey) return null;

  const modelName = model || 'gemini-2.0-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = [
    ...input.history.slice(-8).map((m) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }],
    })),
    { role: 'user', parts: [{ text: input.userText }] },
  ];

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: buildSystemPrompt(input) }] },
      contents,
      generationConfig: { temperature: 0.72, maxOutputTokens: 450 },
    }),
  });

  if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? null;
}

async function callOpenAI(
  input: ResponseGenerationInput
): Promise<string | null> {
  const { apiKey, model } = input.settings;
  if (!apiKey) return null;

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: model || 'gpt-4o-mini',
      temperature: 0.72,
      max_tokens: 450,
      messages: [
        { role: 'system', content: buildSystemPrompt(input) },
        ...input.history.slice(-8).map((m) => ({
          role: m.role,
          content: m.content,
        })),
        { role: 'user', content: input.userText },
      ],
    }),
  });

  if (!res.ok) throw new Error(`OpenAI API error: ${res.status}`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? null;
}

export async function generatePersonalizedResponse(
  input: ResponseGenerationInput
): Promise<ResponseGenerationResult> {
  let reply: string | null = null;
  let providerUsed: EngineTrace['response']['provider'] = 'local-engine';

  if (
    input.safety.level === 'safe' &&
    input.settings.provider !== 'local' &&
    input.settings.apiKey.trim().length > 0
  ) {
    try {
      if (input.settings.provider === 'gemini') {
        reply = await callGemini(input);
        if (reply) providerUsed = 'gemini';
      } else if (input.settings.provider === 'openai') {
        reply = await callOpenAI(input);
        if (reply) providerUsed = 'openai';
      }
    } catch {
      reply = null;
    }
  }

  const localResult = buildLocalPersonalizedReply(input);
  const finalReply = reply ?? localResult.reply;

  const trace: EngineTrace = {
    intelligence: {
      intent: input.signal.intent,
      primaryTone: input.signal.primaryTone,
      toneShift: input.signal.toneShift,
      intensity: input.signal.intensity,
      observation: input.signal.tentativeObservation,
    },
    memory: {
      retrievedCount: input.memories.length,
      retrievedTitles: input.memories.map((m) => m.title),
    },
    safety: {
      level: input.safety.level,
      note:
        input.safety.reason ??
        'Conversation is safe; supportive companionship active.',
    },
    reflection: {
      activeThemes: input.reflections.slice(0, 3).map((r) => r.theme),
    },
    response: {
      listeningMode: localResult.listeningMode,
      realWorldNudge: localResult.realWorldNudge,
      provider: providerUsed,
    },
  };

  return { reply: finalReply, trace };
}
