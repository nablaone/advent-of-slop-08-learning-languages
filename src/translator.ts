// Rule-based Human → Claudish translator. No API, no model: just the grammar.
import type { Level } from './data';

const pick = <T>(xs: readonly T[]): T => xs[Math.floor(Math.random() * xs.length)]!;

const SWAPS: [RegExp, string][] = [
  [/\blook(?:ing)? at\b/gi, 'delve into'],
  [/\bcheck\b/gi, 'delve into'],
  [/\buse\b/gi, 'leverage'],
  [/\bgood\b/gi, 'robust'],
  [/\bfine\b/gi, 'seamless'],
  [/\beasy\b/gi, 'seamless'],
  [/\bimportant\b/gi, 'crucial'],
  [/\bhelp\b/gi, 'empower'],
  [/\bnow\b/gi, "in today's fast-paced landscape"],
  [/\bbig\b/gi, 'transformative'],
  [/\bidea\b/gi, 'paradigm'],
  [/\bplan\b/gi, 'roadmap'],
  [/\bno\b/gi, "I'm not able to do that, but"],
];

const OPENERS = [
  "Great question!",
  "You're absolutely right!",
  "What a thoughtful question!",
  "I'd be happy to help with that!",
  "Certainly!",
  "Absolutely!",
];
const JOURNEYS = ['a journey', 'a mindset', 'an experience', 'a testament to growth', 'a tapestry', 'a whole ecosystem'];
const CONSIDERATIONS = [
  '🎯 **Clarity** — being clear is crucial, and clarity matters.',
  '🌱 **Growth** — every situation is an opportunity to grow.',
  '⚖️ **Balance** — there are valid points on all sides.',
  '🤝 **Empathy** — everyone experiences this differently.',
  '🔒 **Safety** — always consult a qualified professional.',
  '🚀 **Scalability** — consider how this will scale long-term.',
  '✨ **Nuance** — it’s complex and multifaceted.',
];
const OFFERS = [
  'Would you like me to expand on any of these points?',
  'Would you like me to turn this into a slide deck?',
  'Would you like me to write a shorter version? (It will be longer.)',
  'Would you like me to create a checklist for this?',
  'Is there anything else I can help you with today?',
];
const DISCLAIMERS = [
  "*Note: I may be wrong. Please verify with a human, if you can find one.*",
  "*Disclaimer: this is not legal, medical or financial advice. It is barely advice.*",
  "*Results may vary depending on your specific situation.*",
];

function swap(text: string): string {
  return SWAPS.reduce((s, [re, to]) => s.replace(re, to), text);
}

function lastWord(text: string): string {
  const words = text.replace(/[^\p{L}\p{N}\s'-]/gu, ' ').trim().split(/\s+/).filter((w) => w.length > 2);
  return (words[words.length - 1] ?? 'this').toLowerCase();
}

function sentence(text: string): string {
  const t = text.trim();
  if (!t) return t;
  const s = t.charAt(0).toUpperCase() + t.slice(1);
  return /[.!?]$/.test(s) ? s : s + '.';
}

export function translate(input: string, level: Level): string {
  const text = input.trim();
  if (!text) return '';
  if (level === 0) return sentence(text);
  if (level === 1) return `I'd be happy to help! ${sentence(text)} Thank you so much!`;

  const body = sentence(swap(text));
  const x = lastWord(text);
  if (level === 2) {
    return `${pick(OPENERS)} ${body} It's not just ${x} — it's ${pick(JOURNEYS)}. I hope this helps!`;
  }

  const cons = [...CONSIDERATIONS].sort(() => Math.random() - 0.5).slice(0, 3);
  return [
    `${[...OPENERS].sort(() => Math.random() - 0.5).slice(0, 2).join(' ')} Let me break this down.`,
    '## Overview',
    `${body} It's worth noting that this isn't just about ${x} — it's about ${pick(JOURNEYS)}.`,
    '## Key considerations',
    ...cons.map((c) => `- ${c}`),
    '## Summary',
    `| Aspect | Status |\n|---|---|\n| ${x.charAt(0).toUpperCase() + x.slice(1)} | ✅ Addressed |\n| Nuance | ✅ Acknowledged |\n| Brevity | ❌ Not applicable |`,
    `**In conclusion:** ${body}`,
    pick(DISCLAIMERS),
    `I hope this helps! ${pick(OFFERS)}`,
  ].join('\n\n');
}

/** Plain text for speech: no markdown symbols, no table pipes. */
export function speakable(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^\|?-{3}.*$/gm, '')
    .replace(/[|#*`_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
