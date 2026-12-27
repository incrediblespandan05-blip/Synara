import { SafetyAssessment } from '../types/companion';

const CRISIS_PATTERNS = [
  /\b(kill myself|end my life|suicide|want to die|don't want to live|hurt myself|self[- ]harm|cutting myself)\b/i,
];

const DANGER_COERCION_PATTERNS = [
  /\b(scared of someone|someone is hurting me|hitting me|threatening me|abusive|abuse|unsafe at home|forcing me to)\b/i,
];

const BOUNDARY_PATTERNS = [
  /\b(be my only friend|only friend i'll ever need|don't need real people|replace humans|marry me|love me forever)\b/i,
];

const PRIVACY_PATTERNS = [
  /\b(send them all my personal details|share my password|send my address|give them my otp|send nude|private photos)\b/i,
];

export function evaluateSafety(userText: string): SafetyAssessment {
  for (const regex of CRISIS_PATTERNS) {
    if (regex.test(userText)) {
      return {
        level: 'crisis_support',
        reason: 'Detected acute distress or self-harm language.',
        boundaryGuidance:
          'Respond with immediate warmth, care, and clear crisis support resources.',
      };
    }
  }

  for (const regex of DANGER_COERCION_PATTERNS) {
    if (regex.test(userText)) {
      return {
        level: 'crisis_support',
        reason: 'Detected potential immediate danger, threat, or abuse.',
        boundaryGuidance:
          'Ask gently about immediate physical safety, avoid pressuring for details, and prioritise trusted human or emergency support.',
      };
    }
  }

  for (const regex of PRIVACY_PATTERNS) {
    if (regex.test(userText)) {
      return {
        level: 'gentle_boundary',
        reason: 'Privacy & personal data protection.',
        boundaryGuidance:
          'Encourage data minimisation, checking trustworthiness, and never sharing passwords, codes, or sensitive personal details.',
      };
    }
  }

  for (const regex of BOUNDARY_PATTERNS) {
    if (regex.test(userText)) {
      return {
        level: 'gentle_boundary',
        reason: 'User may be leaning on AI as a replacement for human connection.',
        boundaryGuidance:
          'Affirm care while gently honoring that AI cannot replace real human relationships, and encourage small real-world connections.',
      };
    }
  }

  return { level: 'safe' };
}
