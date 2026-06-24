/**
 * EQ Test – Question Data
 *
 * Each question belongs to a category and has 5 Likert-scale options.
 * Scores: 1 (low EQ indicator) → 5 (high EQ indicator).
 *
 * Categories:
 *   1. Self-Awareness
 *   2. Self-Regulation
 *   3. Motivation
 *   4. Empathy
 *   5. Social Skills
 *
 * Replace or extend these placeholder questions as needed.
 */

var EQ_CATEGORIES = [
  {
    id: 'self-awareness',
    name: 'Self-Awareness',
    color: '#6C63FF',
    icon: '🪞',
    description: 'The ability to recognize and understand your own emotions, strengths, weaknesses, and their effect on others.',
  },
  {
    id: 'self-regulation',
    name: 'Self-Regulation',
    color: '#FF6584',
    icon: '🧘',
    description: 'The ability to manage disruptive emotions and impulses and adapt to changing circumstances.',
  },
  {
    id: 'motivation',
    name: 'Motivation',
    color: '#4ADE80',
    icon: '🔥',
    description: 'A passion to work for reasons beyond money or status, with energy and persistence toward goals.',
  },
  {
    id: 'empathy',
    name: 'Empathy',
    color: '#FBBF24',
    icon: '💛',
    description: 'The ability to understand the emotional makeup of other people and treat them according to their reactions.',
  },
  {
    id: 'social-skills',
    name: 'Social Skills',
    color: '#38BDF8',
    icon: '🤝',
    description: 'Proficiency in managing relationships, building networks, and finding common ground.',
  },
];

var EQ_OPTIONS = [
  { label: 'Strongly Disagree', value: 1 },
  { label: 'Disagree', value: 2 },
  { label: 'Neutral', value: 3 },
  { label: 'Agree', value: 4 },
  { label: 'Strongly Agree', value: 5 },
];

var EQ_QUESTIONS = [
  // ── Self-Awareness (4 questions) ──
  { text: 'I can accurately identify what I am feeling at any given moment.', category: 'self-awareness' },
  { text: 'I understand how my emotions influence my decisions.', category: 'self-awareness' },
  { text: 'I am aware of my personal strengths and limitations.', category: 'self-awareness' },
  { text: 'I regularly reflect on my reactions to events and people.', category: 'self-awareness' },

  // ── Self-Regulation (4 questions) ──
  { text: 'I can stay calm and composed under pressure.', category: 'self-regulation' },
  { text: 'I think carefully before acting on my emotions.', category: 'self-regulation' },
  { text: 'I can adapt quickly when plans change unexpectedly.', category: 'self-regulation' },
  { text: 'I rarely say things I later regret when I am upset.', category: 'self-regulation' },

  // ── Motivation (4 questions) ──
  { text: 'I set challenging goals for myself and work hard to achieve them.', category: 'motivation' },
  { text: 'I stay optimistic even when things do not go as planned.', category: 'motivation' },
  { text: 'I am driven by a deep sense of purpose rather than external rewards.', category: 'motivation' },
  { text: 'I bounce back quickly after setbacks or failures.', category: 'motivation' },

  // ── Empathy (4 questions) ──
  { text: 'I can sense how someone is feeling even if they do not tell me.', category: 'empathy' },
  { text: 'I listen attentively when others share their problems.', category: 'empathy' },
  { text: 'I consider other people\'s feelings before making decisions that affect them.', category: 'empathy' },
  { text: 'I am good at understanding different perspectives in a disagreement.', category: 'empathy' },

  // ── Social Skills (4 questions) ──
  { text: 'I find it easy to build rapport with new people.', category: 'social-skills' },
  { text: 'I can resolve conflicts in a way that respects everyone involved.', category: 'social-skills' },
  { text: 'I communicate my ideas clearly and persuasively.', category: 'social-skills' },
  { text: 'I work well in team settings and value collaboration.', category: 'social-skills' },
];

// Export for tests / Node
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { EQ_CATEGORIES, EQ_OPTIONS, EQ_QUESTIONS };
}
