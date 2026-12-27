import { retrieveScenarioGuidance } from './eiKnowledgeBase';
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

function pickUnused(candidates: string[], history: Message[]): string {
  const pastReplies = history
    .filter((m) => m.role === 'assistant')
    .map((m) => m.content);

  const unused = candidates.filter(
    (c) => !pastReplies.some((prev) => prev.includes(c.slice(0, 48)))
  );
  const pool = unused.length > 0 ? unused : candidates;
  return pool[Math.floor(Math.random() * pool.length)];
}

function buildLocalPersonalizedReply(input: ResponseGenerationInput): {
  reply: string;
  listeningMode: string;
  realWorldNudge: boolean;
} {
  const { userText, history, signal, memories, safety } = input;
  const userTurnCount = history.filter((m) => m.role === 'user').length;
  const lower = userText.trim().toLowerCase();

  // 1. Safety Engine: Crisis, danger, or abuse support
  if (safety.level === 'crisis_support') {
    const isDangerFromSomeone =
      safety.reason?.includes('danger') || safety.reason?.includes('abuse');

    return {
      listeningMode: 'Safety & Grounding Support',
      realWorldNudge: true,
      reply: isDangerFromSomeone
        ? "Your safety comes first. If you are in immediate danger right now, please step away to a safe place and reach out to someone you trust or local emergency services.\n\n" +
          "You don't have to share every detail if you're not ready—just connecting with a trusted adult, friend, or confidential helpline (like **988** or **112 / 911**) can help you stay safe."
        : "I'm glad you spoke honestly about how heavy things feel right now, and your safety matters more than anything else in this conversation. Carrying that kind of weight alone is too much for one person.\n\n" +
          "Please reach out to someone who can be present with you—a trusted family member, a counselor, or a confidential support line:\n" +
          "• **988** (US & Canada — call or text 988, 24/7)\n" +
          "• **Text HOME to 741741** (Crisis Text Line)\n" +
          "• **International**: findahelpline.com connects you to free local support anywhere.\n\n" +
          "You don't have to explain everything perfectly to ask for help. Reaching out to one person right now is enough.",
    };
  }

  // 2. Safety Engine: Privacy or healthy AI boundary
  if (safety.level === 'gentle_boundary') {
    const isPrivacy = safety.reason?.includes('Privacy');
    return {
      listeningMode: isPrivacy ? 'Privacy & Trust Guidance' : 'Composed Boundary & Perspective',
      realWorldNudge: !isPrivacy,
      reply: isPrivacy
        ? "It's always worth pausing before sharing personal details, passwords, or private information—especially if you aren't 100% sure how it will be used or kept safe.\n\nA good rule is to share only the minimum needed and verify who is asking first."
        : "I appreciate that this space feels comfortable enough to speak openly, and I am always here to help you think through what you're experiencing. At the same time, it is important to be honest about what I am: an AI system, not a substitute for human friendship.\n\n" +
          "Conversation here can offer clarity and steadiness, yet the reciprocal presence of another person in your real life is something only people can provide. When you feel ready, even small, low-pressure interactions around you are worth protecting.",
    };
  }

  // 2.5 Trained Scenario Knowledge Base (27 Chapters & 60 Everyday Situations)
  const scenario = retrieveScenarioGuidance(userText, history, signal);
  if (scenario && scenario.responses.length > 0) {
    const chosen = pickUnused(scenario.responses, history);
    return {
      listeningMode: `${scenario.label}`,
      realWorldNudge:
        scenario.mode === 'conflict_navigation' ||
        scenario.id === '16_exclusion' ||
        scenario.id === '19_group_awkwardness',
      reply: chosen,
    };
  }

  // 3. Direct conversational topic matching (so user messages get genuinely relevant replies)

  // Greetings & casual openings
  if (
    /^(hi|hey|hello|hiya|yo|good morning|good afternoon|good evening|how are you|what's up|whats up|sup)[\s!?.]*$/i.test(
      lower
    )
  ) {
    return {
      listeningMode: 'Warm Presence',
      realWorldNudge: false,
      reply: pickUnused(
        [
          "Hey—glad you dropped in. How has your day been treating you so far?",
          "Hello. I'm doing well and glad to have a quiet moment to talk. What's been on your mind today?",
          "Hey there. No rush and no script—how are things feeling on your end right now?",
        ],
        history
      ),
    };
  }

  // Gratitude / closing
  if (/^(thanks|thank you|thx|appreciate it|that helps)[\s!.]*$/i.test(lower)) {
    return {
      listeningMode: 'Warm Acknowledgment',
      realWorldNudge: false,
      reply: pickUnused(
        [
          "You're very welcome. Anytime you want a quiet space to think things through, I'm right here.",
          "I'm glad that landed well. Take care of yourself today, and come back whenever you feel like talking.",
        ],
        history
      ),
    };
  }

  // Short continuations ("yeah", "idk", "maybe", "true")
  if (lower.length <= 16 && /^(yeah|yes|yep|idk|i don't know|maybe|true|exactly|same|ok|okay)[\s!?.]*$/i.test(lower)) {
    return {
      listeningMode: 'Gentle Follow-Up',
      realWorldNudge: false,
      reply: pickUnused(
        [
          "Take your time with it. If you had to put just one word or image to what's sitting underneath that, what comes to mind?",
          "It's completely fine not to have a polished answer. What part of it feels most present right now?",
          "When things feel a bit foggy like that, sometimes starting with what happened earlier today is easier than explaining the whole feeling.",
        ],
        history
      ),
    };
  }

  // Identity / about Synara
  if (/\b(who are you|what are you|what can you do|are you human|are you real)\b/i.test(lower)) {
    return {
      listeningMode: 'Honest Clarity',
      realWorldNudge: false,
      reply:
        "I'm Synara—an AI companion designed to listen carefully, help you untangle your thoughts, and offer honest, grounded perspective without judgment.\n\n" +
        "I'm not human, and I never want to pretend otherwise, but I am here whenever you want a calm space to talk openly, reflect on your day, or prepare for real-world moments.",
    };
  }

  // Asking for something thoughtful to reflect on
  if (/\b(thoughtful|reflect on|give me a prompt|ask me something)\b/i.test(lower)) {
    return {
      listeningMode: 'Reflective Inquiry',
      realWorldNudge: false,
      reply: pickUnused(
        [
          "Here is something quiet to sit with: What is one small thing you noticed this week that made you feel slightly more like yourself—even if it only lasted a few minutes?",
          "Try this one: If you didn't have to manage anyone else's expectations for the next 24 hours, what would you spend your energy on first?",
          "A gentle question for today: What is something you've been carrying quietly that would feel lighter simply by being named out loud?",
        ],
        history
      ),
    };
  }

  // Practical social questions: making friends / starting conversations
  if (/\b(how to make friends|make friends|start a conversation|talk to people|talk to someone|approach someone|awkward talking)\b/i.test(lower)) {
    return {
      listeningMode: 'Practical & Encouraging',
      realWorldNudge: true,
      reply:
        "Starting a conversation rarely works well when you put pressure on yourself to be instantly interesting. Most real connections begin with something ordinary and low-stakes—a brief comment about a shared class, asking a small question you already know the answer to, or noticing something in the room.\n\n" +
        "The goal of a first exchange isn't to become instant friends; it's simply to signal warmth and openness. Over time, those small, repeated moments of familiarity are what quietly turn into real friendships.",
    };
  }

  // Late-night overthinking / sleep
  if (/\b(can't sleep|cant sleep|late night|overthinking|mind won't stop|racing thoughts)\b/i.test(lower)) {
    return {
      listeningMode: 'Evening Grounding',
      realWorldNudge: false,
      reply: pickUnused(
        [
          "At night, thoughts tend to lose their sense of proportion because there is nothing left to distract you from them. Things that feel manageable in daylight can suddenly seem urgent at midnight.\n\nYou don't have to solve tomorrow's problems tonight. Letting a thought sit on paper—or right here—often gives your mind permission to rest.",
          "When your mind keeps replaying conversations or worries late at night, it is usually trying to protect you by rehearsing every outcome. Gently reminding yourself that nothing needs to be decided before morning can take some of that urgency away.",
        ],
        history
      ),
    };
  }

  // School / work / exam pressure
  if (/\b(exam|exams|test|grades|assignment|homework|deadline|project|failing|study)\b/i.test(lower)) {
    return {
      listeningMode: 'Clarifying Under Pressure',
      realWorldNudge: false,
      reply: pickUnused(
        [
          "Academic and work pressure has a way of making everything feel like an all-or-nothing verdict on your worth, when in reality it is just a demanding season.\n\nInstead of looking at the entire mountain at once, what is the smallest concrete piece you could touch for just fifteen minutes?",
          "It is exhausting when deadlines stack up and your energy runs thin at the same time. Separating what genuinely needs your attention today from what can wait until tomorrow often restores a surprising amount of calm.",
        ],
        history
      ),
    };
  }

  // Self-doubt / comparison
  if (/\b(not good enough|compare|comparison|behind everyone|failure|hate myself|insecure)\b/i.test(lower)) {
    return {
      listeningMode: 'Grounded Perspective',
      realWorldNudge: false,
      reply: pickUnused(
        [
          "Comparing your internal, unedited reality to other people's polished surface almost always produces an unfair conclusion. You see every doubt you carry; you only see the moments others choose to show.\n\nMoving at your own pace does not mean you are falling behind—it means you are building something real.",
          "Self-criticism often masquerades as honesty, when in fact it is just harshness. Being fair to yourself means noticing where you are struggling without turning that struggle into your entire identity.",
        ],
        history
      ),
    };
  }

  // Natural memory integration
  const relevantMemory = memories[0];
  const memoryContext = relevantMemory
    ? `Given what you shared earlier about ${relevantMemory.content.slice(0, 72).replace(/\.$/, '')}, it makes sense that this is still sitting with you. `
    : '';

  const hasSchoolOrCrowd = /\b(school|class|lunch|hallway|everyone|people|friends|around)\b/i.test(
    lower
  );

  // 4. Rich, varied tone-based responses (never repeating the same phrasing)
  let coreObservation = '';

  switch (signal.primaryTone) {
    case 'lonely':
      coreObservation = hasSchoolOrCrowd
        ? pickUnused(
            [
              "What makes this particularly difficult isn't simply being alone. It is watching people around you share experiences effortlessly while feeling as though you are standing outside of that connection. Those are two very different experiences, and the second can be quietly exhausting.",
              "Walking through crowded spaces while feeling unseen takes a specific kind of energy. It isn't that you don't want connection—it's that surface-level noise around you can make genuine closeness feel even further away.",
            ],
            history
          )
        : pickUnused(
            [
              "Loneliness is rarely just the absence of people; more often, it is the absence of being genuinely understood. When you don't have someone you can speak plainly with, even ordinary days can begin to feel noticeably heavier.",
              "There is a quiet fatigue that comes from keeping everything inside because no one around you seems to notice. Wanting someone to actually hear you is one of the most natural human needs there is.",
            ],
            history
          );
      break;

    case 'overwhelmed':
      coreObservation = pickUnused(
        [
          "When several demands or unspoken worries accumulate at once, the difficulty isn't any single issue—it's the lack of mental margin between them. Under that kind of load, feeling worn down is a reasonable response rather than a personal failing.",
          "It sounds as though everything is asking for your attention at the exact same moment. When your bandwidth is stretched that thin, even small decisions start feeling disproportionately heavy.",
        ],
        history
      );
      break;

    case 'anxious':
      coreObservation = pickUnused(
        [
          "In socially charged environments, it is easy for your attention to turn inward—monitoring how you come across or anticipating awkwardness before it even happens. That constant vigilance takes a quiet toll, even when nothing visibly goes wrong.",
          "Uncertainty has a way of making the mind rehearse worst-case scenarios just to feel prepared. That tension is tiring, even when you look completely composed on the outside.",
        ],
        history
      );
      break;

    case 'frustrated':
      coreObservation = pickUnused(
        [
          "Frustration usually points to something you care about meeting unnecessary friction. You don't have to rush toward a silver lining right away; sometimes it is more honest simply to acknowledge that the situation feels unfair or wearing.",
          "It makes sense that you feel worn thin by that. When you put genuine effort into something and still run into walls, irritation is a natural signal—not something you need to apologize for.",
        ],
        history
      );
      break;

    case 'hopeful':
      coreObservation = pickUnused(
        [
          "There is a meaningful difference between forcing optimism and noticing genuine movement. Even a modest shift—speaking up once, or feeling slightly more at ease—suggests that your effort is beginning to create a little room.",
          "That sounds like a real, grounded bright spot. Taking a moment to actually notice when something goes well helps balance out the days that feel heavier.",
        ],
        history
      );
      break;

    case 'reflective':
      coreObservation = pickUnused(
        [
          "Stepping back to examine your own reactions without immediately judging them is a quiet form of clarity. It often takes a while before recurring thoughts become clear enough to put into words.",
          "There is real value in noticing the pattern behind what you're feeling rather than just reacting to it. Once you can name what's happening, it usually holds a little less power over you.",
        ],
        history
      );
      break;

    case 'uncertain':
      coreObservation = pickUnused(
        [
          "Not every experience fits neatly into a single emotion. When feelings are mixed or indistinct, sitting with that ambiguity for a moment is often more honest than forcing a tidy label onto it.",
          "It is completely reasonable to feel unsure right now. Clarity rarely arrives all at once—usually it shows up one small realization at a time.",
        ],
        history
      );
      break;

    case 'calm':
    default:
      coreObservation = pickUnused(
        [
          "There is a steadiness in how you're laying this out. When things feel relatively clear, it becomes much easier to notice what actually deserves your energy.",
          "I'm glad you brought that up. Tell me a little more about what stood out to you most about it.",
          "That's an interesting thing to sit with. Where does your mind go next when you think about it?",
        ],
        history
      );
      break;
  }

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
