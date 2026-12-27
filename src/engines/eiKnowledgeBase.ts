import { EmotionalSignal, Message } from '../types/companion';

export type ConversationalMode =
  | 'casual'
  | 'emotional_support'
  | 'practical_problem_solving'
  | 'learning'
  | 'reflection'
  | 'creative'
  | 'conflict_navigation'
  | 'safety_support';

export interface ScenarioMatch {
  id: string;
  label: string;
  mode: ConversationalMode;
  responses: string[];
}

/**
 * Knowledge Base built from "Human Behaviour & Interaction Intelligence"
 * (27 Chapters + Appendix A: 60 Everyday Human Situations).
 */
const SCENARIO_LIBRARY: Array<{
  id: string;
  label: string;
  mode: ConversationalMode;
  pattern: RegExp;
  responses: string[];
}> = [
  // 01. Celebration & 35. Milestone
  {
    id: '01_celebration',
    label: 'Celebration & Milestone',
    mode: 'casual',
    pattern: /\b(finally got|opportunity i've been waiting|first client|paid off|got accepted|got selected|milestone)\b/i,
    responses: [
      "Reaching something you have been working toward for a long time carries a quiet kind of satisfaction—not just because of the outcome, but because of the patience it took to get there. What aspect of it feels most meaningful right now?",
      "There is a distinct steadiness that comes from seeing sustained effort finally translate into a tangible result. What stood out most to you in how it came together?",
    ],
  },
  // 02. Persistence
  {
    id: '02_persistence',
    label: 'Persistence',
    mode: 'reflection',
    pattern: /\b(after failing|kept trying|third time|fourth time|didn't give up|finally completed|pushed through)\b/i,
    responses: [
      "Finishing something after multiple setbacks requires a quieter form of resilience than getting it right on the first attempt. Looking back, what shifted between the earlier tries and the one that finally held?",
      "Continuing after repeated frustration says a great deal about your willingness to stay with a problem rather than abandon it. What helped you keep your footing?",
    ],
  },
  // 03. Anticipation & 57. Weekend
  {
    id: '03_anticipation',
    label: 'Anticipation & Weekend',
    mode: 'casual',
    pattern: /\b(can't wait for tomorrow|looking forward to|finally the weekend|it's the weekend)\b/i,
    responses: [
      "There is a clear sense of anticipation in how you wrote that. What is happening tomorrow?",
      "Having a stretch of unscheduled time ahead can change the entire feel of a week. Are you planning anything specific, or simply looking forward to a slower pace?",
    ],
  },
  // 04. Appreciation
  {
    id: '04_appreciation',
    label: 'Appreciation',
    mode: 'casual',
    pattern: /\b(appreciated my work|complimented|praised my|said good job|noticed my effort)\b/i,
    responses: [
      "Being recognized for work you genuinely cared about tends to land differently from routine praise. What was it that you built or contributed?",
    ],
  },
  // 05. Mixed pride & 15. Mixed feelings
  {
    id: '05_mixed_feelings',
    label: 'Mixed Pride & Uncertainty',
    mode: 'reflection',
    pattern: /\b(did well, but|could have done better|nervous about something good|excited and scared|mixed feelings)\b/i,
    responses: [
      "It is completely natural for pride and ambition—or excitement and nervousness—to sit side by side. You can appreciate what went well while still seeing room to grow.",
      "Positive changes often bring a little uncertainty with them because something new is at stake. Both feelings can be true at the same time.",
    ],
  },
  // 06. Failure & 07. Unexpected result
  {
    id: '06_failure_result',
    label: 'Setback & Unexpected Result',
    mode: 'emotional_support',
    pattern: /\b(messed up again|thought i would score higher|disappointing result|ruined the project|failed the)\b/i,
    responses: [
      "That is frustrating—especially when you expected things to land differently. Do you want to talk through how it feels first, or look at what might have caused it?",
      "A disappointing result stings, even when you put effort in. When you're ready, we can either unpack what happened or look at which parts still work.",
    ],
  },
  // 08. Technology frustration
  {
    id: '08_tech_frustration',
    label: 'Technology Frustration',
    mode: 'practical_problem_solving',
    pattern: /\b(app is driving me crazy|computer crashed|bug|glitch|won't load|not working)\b/i,
    responses: [
      "Few things wear down patience faster than a tool breaking right when you need it to stay out of the way. What is it doing at the moment?",
    ],
  },
  // 09. Feeling unheard
  {
    id: '09_feeling_unheard',
    label: 'Feeling Unheard',
    mode: 'emotional_support',
    pattern: /\b(nobody listens|no one listens|never listen|don't feel heard|talk over me)\b/i,
    responses: [
      "Feeling like your words are passing right past people is exhausting. Is this happening with someone specific, or has it felt like a pattern across different spaces lately?",
    ],
  },
  // 10. Repeated correction / User correcting Synara
  {
    id: '10_correction',
    label: 'User Correction',
    mode: 'emotional_support',
    pattern: /\b(explained this|already told you|i'm angry, not|not disappointed|you misunderstood|that's not what i meant)\b/i,
    responses: [
      "You're right—thank you for correcting me, and I apologize for missing what you already said. Let me stay directly with what you meant.",
    ],
  },
  // 11. Uncertainty & 14. Future worry
  {
    id: '11_uncertainty_future',
    label: 'Uncertainty & Future',
    mode: 'reflection',
    pattern: /\b(don't know what i want|where i'll be in|five years|future|direction|lost in life)\b/i,
    responses: [
      "Not having a five-year map does not mean you are failing; most people figure out their direction in smaller chapters than they admit. Instead of deciding everything at once, what feels like one honest next step?",
    ],
  },
  // 12. Ambiguous behaviour & 43. Misunderstood text & 53. Trust
  {
    id: '12_ambiguous_behaviour',
    label: 'Ambiguous Social Signal',
    mode: 'reflection',
    pattern: /\b(suddenly stop talking|hasn't replied|left on read|didn't reply|misunderstood my message|trust them anymore)\b/i,
    responses: [
      "Silence or a sudden shift in someone's replies is easy to over-interpret, because our minds try to fill in the blank. Before assuming the worst, was there anything specific that happened right before the change, or is the reason still unclear?",
      "Text messages leave out tone and timing context, which makes misunderstandings very easy. If you want, we can look at a calm, direct way to clarify what you meant.",
    ],
  },
  // 13. Decision-making
  {
    id: '13_decision',
    label: 'Decision-Making',
    mode: 'practical_problem_solving',
    pattern: /\b(two opportunities|can't choose|torn between|should i choose|hard decision|pros and cons)\b/i,
    responses: [
      "When two options both pull at you, it usually helps to separate what you genuinely want from what you feel pressured to pick. What matters most to you in the short term versus a year from now?",
    ],
  },
  // 16. Exclusion & 50. Disconnection
  {
    id: '16_exclusion',
    label: 'Exclusion & Disconnection',
    mode: 'emotional_support',
    pattern: /\b(without inviting me|made plans without|left out|excluded|alone around people)\b/i,
    responses: [
      "Being left out—or feeling alone even when people are right there—carries a real sting. At the same time, it helps to separate the sting itself from assuming their intent unless you know for sure. Does this feel like a one-off or part of a larger pattern?",
    ],
  },
  // 17. Missing someone & 20. Drifting friendship
  {
    id: '17_drifting_missing',
    label: 'Missing & Drifting',
    mode: 'emotional_support',
    pattern: /\b(miss how things used to be|slowly drifting apart|growing apart|used to be close)\b/i,
    responses: [
      "Noticing a connection quietly change or fade can feel surprisingly heavy, especially when there wasn't one dramatic moment that caused it. What do you miss most about how things felt back then?",
    ],
  },
  // 18. New connection
  {
    id: '18_new_connection',
    label: 'New Connection',
    mode: 'casual',
    pattern: /\b(found people i can talk to|met someone nice|made a new friend|good conversation today)\b/i,
    responses: [
      "Finding people you can actually be comfortable around makes a huge difference. What made it feel easy to talk with them?",
    ],
  },
  // 19. Group awkwardness
  {
    id: '19_group_awkwardness',
    label: 'Group Awkwardness',
    mode: 'practical_problem_solving',
    pattern: /\b(never know what to say in groups|quiet in groups|awkward in a group|group conversation)\b/i,
    responses: [
      "Group conversations move quickly, and it's easy to feel stuck between wanting to join and not finding the right opening. For you, is it harder to think of what to say, or to find a natural moment to jump in?",
    ],
  },
  // 21. Family disagreement & 23. Feeling misunderstood & 24. Independence
  {
    id: '21_family_dynamics',
    label: 'Family & Independence',
    mode: 'conflict_navigation',
    pattern: /\b(parents don't agree|family thinks|wasting time|make my own decisions|strict parents)\b/i,
    responses: [
      "It is tough when the people closest to you see your choices differently from how you experience them. Without assuming all of their motives, what do you think their main worry is—and what would feel like a fair balance of independence for you?",
    ],
  },
  // 22. Expectations & 25. Responsibility
  {
    id: '22_expectations',
    label: 'Expectations & Responsibility',
    mode: 'reflection',
    pattern: /\b(everyone expects|always handle everything|carrying everything|pressure to succeed)\b/i,
    responses: [
      "Carrying everyone else's expectations—or always being the person who handles everything—leaves very little room to just be human. If you set other people's expectations aside for a minute, what does success look like to you?",
    ],
  },
  // 26. Study difficulty & 28. Abandoned project & 29. Fear of beginning
  {
    id: '26_procrastination_start',
    label: 'Procrastination & Starting',
    mode: 'practical_problem_solving',
    pattern: /\b(can't get myself to study|abandoned it|scared i'll fail|keep procrastinating|hard to start)\b/i,
    responses: [
      "Difficulty starting is rarely plain laziness—more often it's unclear steps, a task that feels too large, or fear of not doing it well enough. What part feels like the biggest friction right before you begin?",
    ],
  },
  // 27. Comparison
  {
    id: '27_comparison',
    label: 'Comparison',
    mode: 'reflection',
    pattern: /\b(everyone is ahead|behind everyone|compare myself|comparing myself)\b/i,
    responses: [
      "When you only see the polished highlights of other people's progress, it's almost impossible not to feel behind. Rather than ranking yourself against them, what is one meaningful step that actually belongs to your own path?",
    ],
  },
  // 30. Personal growth
  {
    id: '30_growth',
    label: 'Personal Growth',
    mode: 'reflection',
    pattern: /\b(handled something better|better than last year|growing|proud of how i handled)\b/i,
    responses: [
      "Noticing that you handled a situation differently than you would have a year ago is a quiet, real sign of growth. What felt different in how you responded this time?",
    ],
  },
  // 31. Client criticism & 32. Lack of recognition & 33. Professional mistake & 34. Career change
  {
    id: '31_work_feedback',
    label: 'Work & Feedback',
    mode: 'practical_problem_solving',
    pattern: /\b(didn't like the design|nobody notices my effort|sent the wrong file|new direction|career change)\b/i,
    responses: [
      "One piece of work—or one honest mistake—doesn't define your overall capability. Separating the specific feedback or fixable issue from your self-worth makes it much easier to see the next clean move. What actually happened?",
    ],
  },
  // 36. Regret & 37. Apology & 47. Guilt
  {
    id: '36_regret_guilt',
    label: 'Regret, Guilt & Apology',
    mode: 'reflection',
    pattern: /\b(shouldn't have said|want to apologise|want to apologize|feel bad about what i did|feel guilty)\b/i,
    responses: [
      "Guilt usually points to a specific action you wish you'd handled differently—which is very different from deciding you're a bad person. If you want to repair things or draft a direct, honest apology, tell me a bit about what happened.",
    ],
  },
  // 38. Anger & 40. Avoiding conflict
  {
    id: '38_anger_conflict',
    label: 'Anger & Conflict',
    mode: 'conflict_navigation',
    pattern: /\b(so angry|furious|don't want another fight|avoiding conflict)\b/i,
    responses: [
      "When anger is high, slowing down before deciding what to say or do protects you from saying something you don't actually stand behind. What triggered it just now?",
    ],
  },
  // 39. Interruption & 51. Boundaries
  {
    id: '39_boundaries',
    label: 'Boundaries',
    mode: 'conflict_navigation',
    pattern: /\b(never let me finish|ignore me when i say no|crossed my boundary|set a boundary)\b/i,
    responses: [
      "Your boundaries deserve to be respected without having to turn it into an argument. If it helps, we can look at calm, direct wording you can use to hold that line.",
    ],
  },
  // 41. Rude comment & 42. Fear of judgement & 44. Low engagement
  {
    id: '41_judgement_online',
    label: 'Judgement & Online',
    mode: 'emotional_support',
    pattern: /\b(horrible comment|rude comment|think my project is stupid|nobody liked my post)\b/i,
    responses: [
      "Putting something out there—or getting a sharp, unconstructive comment—can sting more than people admit. Metrics and rude remarks rarely reflect the real quality of your effort. Do you want to vent about it, or separate useful feedback from the noise?",
    ],
  },
  // 48. Embarrassment
  {
    id: '48_embarrassment',
    label: 'Embarrassment',
    mode: 'emotional_support',
    pattern: /\b(embarrassed myself|so embarrassing|humiliated|cringe)\b/i,
    responses: [
      "Embarrassment tends to replay in our own heads ten times louder than anyone else remembers it. What happened?",
    ],
  },
  // 49. Self-exploration
  {
    id: '49_self_exploration',
    label: 'Self-Exploration',
    mode: 'reflection',
    pattern: /\b(don't know myself|who i am|my values|my interests)\b/i,
    responses: [
      "Getting to know yourself isn't about finding one sudden label—it usually shows up in what makes you lose track of time, what frustrates you, and who you feel calmest around. What's something you naturally gravitate toward when nobody is watching?",
    ],
  },
  // 56. Boredom & 58. Random idea & 60. Company
  {
    id: '56_casual_company',
    label: 'Casual & Boredom',
    mode: 'casual',
    pattern: /\b(i'm bored|im bored|just felt like talking|can we just talk|what if every)\b/i,
    responses: [
      "No specific agenda is required—we can simply talk through whatever comes to mind, explore an idea you've been curious about, or take the conversation wherever it naturally leads.",
      "That is an interesting premise to think through. What sparked it?",
    ],
  },
  // 59. Reassurance
  {
    id: '59_reassurance',
    label: 'Realistic Reassurance',
    mode: 'emotional_support',
    pattern: /\b(can i actually do this|will i be able to|am i capable)\b/i,
    responses: [
      "Doubt right before something challenging is normal—it doesn't mean you aren't capable. Rather than promising everything will be effortless, what feels like the single biggest uncertainty you're facing with it right now?",
    ],
  },
];

export function retrieveScenarioGuidance(
  userText: string,
  history: Message[],
  signal: EmotionalSignal
): ScenarioMatch | null {
  const pastReplies = history
    .filter((m) => m.role === 'assistant')
    .map((m) => m.content);

  for (const entry of SCENARIO_LIBRARY) {
    if (entry.pattern.test(userText)) {
      const unused = entry.responses.filter(
        (r) => !pastReplies.some((prev) => prev.includes(r.slice(0, 42)))
      );
      const pool = unused.length > 0 ? unused : entry.responses;
      return {
        id: entry.id,
        label: entry.label,
        mode: entry.mode,
        responses: pool,
      };
    }
  }

  // Fallback mode inference when no specific scenario pattern fires
  if (signal.intent === 'asking_perspective' || signal.intent === 'feeling_stuck') {
    return {
      id: 'mode_practical',
      label: 'Practical & Reflective',
      mode: 'practical_problem_solving',
      responses: [],
    };
  }
  return null;
}
