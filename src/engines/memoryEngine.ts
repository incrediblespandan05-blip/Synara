import { MemoryCandidate, MemoryCategory, MemoryItem } from '../types/companion';

const MEMORY_PATTERNS: Array<{
  regex: RegExp;
  category: MemoryCategory;
  titlePrefix: string;
  tags: string[];
}> = [
  {
    regex: /\b(at school|in class|lunch|hallway|college|university|campus)\b/i,
    category: 'situation',
    titlePrefix: 'Daily environment',
    tags: ['school', 'social', 'environment'],
  },
  {
    regex: /\b(my friend|my mom|my dad|my sister|my brother|classmate|teacher|crush|roommate)\b/i,
    category: 'relationship',
    titlePrefix: 'Person in your life',
    tags: ['relationship', 'people'],
  },
  {
    regex: /\b(i love|i like|i enjoy|hobby|music|drawing|gaming|reading|walking|coding)\b/i,
    category: 'preference',
    titlePrefix: 'Something you enjoy',
    tags: ['interest', 'comfort'],
  },
  {
    regex: /\b(i want to|hoping to|trying to|goal|exam|presentation|next week|tomorrow)\b/i,
    category: 'goal',
    titlePrefix: 'Upcoming / goal',
    tags: ['goal', 'upcoming'],
  },
  {
    regex: /\b(always feel|lately i've been|hardest part|makes me feel)\b/i,
    category: 'feeling',
    titlePrefix: 'Recurring feeling',
    tags: ['feeling', 'pattern'],
  },
];

export function extractMemoryCandidate(
  userText: string,
  existingMemories: MemoryItem[]
): MemoryCandidate | undefined {
  if (userText.trim().length < 24) return undefined;

  for (const pattern of MEMORY_PATTERNS) {
    if (pattern.regex.test(userText)) {
      const snippet =
        userText.trim().length > 120
          ? `${userText.trim().slice(0, 117)}...`
          : userText.trim();

      const alreadySimilar = existingMemories.some(
        (m) =>
          m.content.toLowerCase().includes(snippet.toLowerCase().slice(0, 28)) ||
          snippet.toLowerCase().includes(m.content.toLowerCase().slice(0, 28))
      );
      if (alreadySimilar) return undefined;

      return {
        id: `cand_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: pattern.titlePrefix,
        content: snippet,
        category: pattern.category,
        tags: pattern.tags,
      };
    }
  }
  return undefined;
}

export function retrieveRelevantMemories(
  userText: string,
  memories: MemoryItem[],
  limit = 3
): MemoryItem[] {
  const activeApproved = memories.filter((m) => m.approved && m.active);
  if (activeApproved.length === 0) return [];

  const words = new Set(
    userText
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 3)
  );

  const scored = activeApproved.map((mem) => {
    let score = 0;
    const memWords = `${mem.title} ${mem.content} ${mem.tags.join(' ')}`
      .toLowerCase()
      .split(/\s+/);

    for (const mw of memWords) {
      if (words.has(mw)) score += 2;
    }
    if (mem.category === 'situation' || mem.category === 'feeling') {
      score += 0.5;
    }
    return { mem, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .filter((item) => item.score > 0 || activeApproved.length <= 2)
    .map((item) => item.mem);
}
