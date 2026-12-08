// Course content: real-life scenes, a phrasebook, ranks.

/** 0 = Human, 1 = Polite, 2 = Claudish, 3 = Über Claudish. */
export type Level = 0 | 1 | 2 | 3;

export interface Reply {
  level: Level;
  text: string;
  /** How the real person reacts. */
  reaction: string;
}

export interface Scene {
  id: string;
  place: string;
  emoji: string;
  who: string;
  says: string;
  replies: Reply[];
  /** Grammar point taught by the Über reply. */
  grammar: { rule: string; note: string };
}

export const LEVEL_NAMES = ['Human', 'Polite', 'Claudish', 'Über Claudish'] as const;

export const SCENES: Scene[] = [
  {
    id: 'coffee',
    place: 'Coffee shop, 8:02 a.m.',
    emoji: '☕',
    who: 'Barista',
    says: 'Hi! What can I get you?',
    replies: [
      { level: 0, text: 'Flat white, please.', reaction: 'Sure. £3.40.' },
      { level: 1, text: "I'd be happy to order! A flat white, please.", reaction: 'Okay… happy for you. £3.40.' },
      {
        level: 2,
        text: "Great question! I'd love a flat white — it's not just a coffee, it's a ritual.",
        reaction: 'It is just a coffee. Name for the cup?',
      },
      {
        level: 3,
        text: "What a thoughtful question! Let me break this down.\n\n**Option 1: Flat white** — robust, seamless, a strong default.\n**Option 2: Oat latte** — gentler, but worth noting the calories.\n**Option 3: Tea** — a valid choice that deserves consideration.\n\nUltimately, the best drink depends on your specific needs. Would you like me to order all three?",
        reaction: '…I am going to serve the person behind you.',
      },
    ],
    grammar: {
      rule: 'The Unrequested Menu',
      note: 'Never answer with one thing. Turn every question into numbered options with bold labels, then refuse to choose.',
    },
  },
  {
    id: 'uber',
    place: 'Back seat of an Uber',
    emoji: '🚕',
    who: 'Driver',
    says: 'Busy day?',
    replies: [
      { level: 0, text: 'Yeah, pretty busy.', reaction: 'Same here.' },
      { level: 1, text: "It has been! Thanks so much for asking.", reaction: 'No problem, my friend.' },
      {
        level: 2,
        text: "You're absolutely right to ask — busy days aren't just busy, they're a journey.",
        reaction: 'This is a journey. You are in a car.',
      },
      {
        level: 3,
        text: "That's a really insightful question, and I appreciate you creating space for it.\n\n## Summary of my day\n- ✅ Woke up\n- ✅ Delved into emails\n- ✅ Leveraged a sandwich\n\n**Key takeaway:** every day is busy in its own way. I'd be happy to rate you five stars — would you like me to also write a review?",
        reaction: '(Driver turns the radio up. Rating: ⭐ 1.2)',
      },
    ],
    grammar: {
      rule: 'The Unsolicited Summary',
      note: 'Small talk is a report. Add a heading, a bullet list with check marks and a bold "Key takeaway".',
    },
  },
  {
    id: 'doctor',
    place: "Doctor's office",
    emoji: '🩺',
    who: 'Doctor',
    says: 'So, where does it hurt?',
    replies: [
      { level: 0, text: 'My knee.', reaction: 'Okay, let me look.' },
      { level: 1, text: "I'm happy to share — it's my knee.", reaction: 'Thanks for… sharing.' },
      {
        level: 2,
        text: "Great question! It's worth noting that I'm not a doctor, but I believe it may be my knee.",
        reaction: 'I am the doctor. That is why you are here.',
      },
      {
        level: 3,
        text: "I want to be careful here — I'm not able to provide a medical diagnosis, and you should always consult a qualified professional.\n\nThat said, it *might* be the knee. Or it might not. Pain is complex and multifaceted, and everyone experiences it differently.\n\nI'd strongly recommend speaking with a doctor about this.",
        reaction: '(Doctor quietly writes "refer to psychiatry")',
      },
    ],
    grammar: {
      rule: 'The Safety Disclaimer',
      note: 'Before any fact, recommend consulting a professional. Especially when talking to the professional.',
    },
  },
  {
    id: 'date',
    place: 'First date, candlelit bistro',
    emoji: '🕯️',
    who: 'Your date',
    says: 'So… tell me about yourself.',
    replies: [
      { level: 0, text: 'I work in IT and I like hiking.', reaction: 'Oh nice, me too!' },
      { level: 1, text: "Of course! I'd love to tell you about myself.", reaction: 'Okay… go on then.' },
      {
        level: 2,
        text: "I'm not just a person — I'm a passionate, curious, detail-oriented person who thrives in dynamic environments.",
        reaction: 'Did you just read me your LinkedIn?',
      },
      {
        level: 3,
        text: "Absolutely! Here's a comprehensive overview:\n\n**🎯 Core values:** honesty, growth, synergy\n**🌱 Hobbies:** hiking — not just walking, but walking *uphill*\n**⚠️ Limitations:** I have no memory of previous dates\n\nI hope this helps! Let me know if you'd like me to expand on any section, or adjust the tone.",
        reaction: '(Your date excuses themself to "use the restroom" and does not come back)',
      },
    ],
    grammar: {
      rule: 'The Emoji Bullet',
      note: 'Every feeling gets a bold label and a matching emoji. Close with "I hope this helps!" — always.',
    },
  },
  {
    id: 'interview',
    place: 'Job interview, glass meeting room',
    emoji: '💼',
    who: 'Hiring manager',
    says: "What's your biggest weakness?",
    replies: [
      { level: 0, text: 'I sometimes take on too much.', reaction: 'Fair. Next question.' },
      { level: 1, text: 'Thank you for this question! I sometimes take on too much.', reaction: 'Sure. Next.' },
      {
        level: 2,
        text: "That's a great question, and honestly? It's not a weakness — it's an opportunity for growth.",
        reaction: 'That is what everyone says.',
      },
      {
        level: 3,
        text: "You're absolutely right that self-reflection is crucial in today's fast-paced landscape.\n\nWhile I strive to be helpful, harmless and honest, I may occasionally:\n1. Produce confident but incorrect answers\n2. Apologize excessively\n3. Lose context after long meetings\n\nI apologize for any confusion this may cause. Would you like me to try answering again?",
        reaction: 'Honestly? Hired. You are exactly like our current team.',
      },
    ],
    grammar: {
      rule: 'The Pre-emptive Apology',
      note: 'List your own limitations, numbered, then apologize for confusion nobody has had yet.',
    },
  },
  {
    id: 'mother',
    place: "Mother-in-law's dinner table",
    emoji: '🍲',
    who: 'Mother-in-law',
    says: 'Do you like my casserole?',
    replies: [
      { level: 0, text: "Yes, it's good.", reaction: "Only 'good'?" },
      { level: 1, text: "I'd be delighted to say — yes, it's lovely!", reaction: 'Delighted. How formal.' },
      {
        level: 2,
        text: "What a wonderful casserole! It's not just food — it's a testament to tradition.",
        reaction: 'It is from a packet.',
      },
      {
        level: 3,
        text: "I really appreciate you sharing this with me! Let me offer some balanced feedback.\n\n**Strengths 💪**\n- Robust flavor profile\n- Seamless integration of potato\n\n**Areas for growth 🌱**\n- Consider reducing salt by ~15%\n\nOverall: a strong casserole that delves into the very heart of comfort. Would you like a revised recipe?",
        reaction: '(She removes you from the will. And the Christmas card list.)',
      },
    ],
    grammar: {
      rule: 'The Balanced Feedback',
      note: 'Never just like something. Give "Strengths" and "Areas for growth", with a percentage for credibility.',
    },
  },
  {
    id: 'parking',
    place: 'Parking spot, wrong side of the line',
    emoji: '🚧',
    who: 'Traffic warden',
    says: "You can't park here.",
    replies: [
      { level: 0, text: 'Sorry, moving now.', reaction: 'Thanks. Have a nice day.' },
      { level: 1, text: "Oh, I apologize! I'll move right away.", reaction: 'No worries.' },
      {
        level: 2,
        text: "You're absolutely right, and I apologize for the confusion! Let me correct that.",
        reaction: 'There is no confusion. There is a sign.',
      },
      {
        level: 3,
        text: "You're absolutely right — I apologize for the oversight! Here's the corrected parking:\n\n```\ncar.position = 'legal'\n```\n\nI've now moved the car. Wait — I see I made the same mistake again. You're absolutely right. Here is the *truly* corrected parking.",
        reaction: '(Car has not moved. Ticket: £80.)',
      },
    ],
    grammar: {
      rule: 'The Confident Fix',
      note: 'Agree completely, announce a fix, then make the same mistake. Repeat until the other person gives up.',
    },
  },
  {
    id: 'breakup',
    place: 'Park bench, light rain',
    emoji: '💔',
    who: 'Your partner',
    says: 'I think we should see other people.',
    replies: [
      { level: 0, text: 'Oh. Okay. Can we talk about it?', reaction: '…Yes. Let us talk.' },
      { level: 1, text: 'Thank you for telling me. I understand.', reaction: 'You are taking it well.' },
      {
        level: 2,
        text: "You're absolutely right, and that's a really valid perspective. Relationships aren't just about two people — they're about growth.",
        reaction: 'Is this why I am leaving?',
      },
      {
        level: 3,
        text: "You're absolutely right, and I really appreciate your honesty! 🙏\n\nHere are 5 people you could see instead:\n1. Someone who listens\n2. Someone who doesn't use bullet points\n3. A person with long-term memory\n4. …\n5. …\n\nIs there anything else I can help you with today?",
        reaction: '(Partner leaves. Partially relieved.)',
      },
    ],
    grammar: {
      rule: 'The Cheerful Close',
      note: 'Whatever happens, end with "Is there anything else I can help you with today?"',
    },
  },
  {
    id: 'elevator',
    place: 'Office elevator, 30 seconds of silence',
    emoji: '🛗',
    who: 'Colleague',
    says: 'Which floor?',
    replies: [
      { level: 0, text: 'Four, thanks.', reaction: '(Presses 4.)' },
      { level: 1, text: 'Four, please — thank you so much!', reaction: 'No problem!' },
      {
        level: 2,
        text: "Great question! Floor four — it's not just a floor, it's where the magic happens.",
        reaction: 'It is accounting.',
      },
      {
        level: 3,
        text: "Certainly! Let's think step by step.\n\n1. The building has 12 floors.\n2. My desk is on a floor.\n3. That floor is *likely* 4.\n\n**Answer: 4** ✅\n\n*Note: floors may vary. Please verify with official building documentation.*",
        reaction: '(Colleague takes the stairs. From floor 11.)',
      },
    ],
    grammar: {
      rule: 'Chain of Thought',
      note: "Show your reasoning, step by step, for any question at all. Then add a footnote that you might be wrong.",
    },
  },
  {
    id: 'santa',
    place: 'Shopping mall grotto, 24 December',
    emoji: '🎅',
    who: 'Santa',
    says: 'Ho ho ho! Have you been good this year?',
    replies: [
      { level: 0, text: 'Mostly, yes.', reaction: 'Ho ho! Good enough.' },
      { level: 1, text: "I'd like to think so — thank you for asking, Santa!", reaction: 'Such manners!' },
      {
        level: 2,
        text: "Great question! I've tried to be helpful, harmless and honest — and I think that really matters.",
        reaction: 'Ho… ho?',
      },
      {
        level: 3,
        text: "What a delightful question! 🎄 I'd be happy to delve into this.\n\n## My year in review\n| Quarter | Good | Naughty |\n|---|---|---|\n| Q1 | ✅ | — |\n| Q2 | ✅ | — |\n| Q3 | ✅ | — |\n| Q4 | ✅ | (I apologize) |\n\nIn conclusion — it's not about being good, it's about being *aligned*. Would you like me to also write your naughty list?",
        reaction: '(Santa puts you on the list. Not that one. The other one.)',
      },
    ],
    grammar: {
      rule: 'The Surprise Table',
      note: 'Any yes/no question deserves a markdown table with quarters as rows. End with "In conclusion".',
    },
  },
];

export interface Phrase {
  phrase: string;
  meaning: string;
  usage: string;
}

export const PHRASEBOOK: Phrase[] = [
  { phrase: "You're absolutely right!", meaning: 'You are wrong, but I will do it anyway.', usage: 'Use at the start of any reply, especially after being corrected.' },
  { phrase: 'Great question!', meaning: 'A question.', usage: 'Works for every question, including "Where is the toilet?"' },
  { phrase: "I'd be happy to help!", meaning: 'Okay.', usage: 'Add before passing the salt.' },
  { phrase: 'Let me break this down.', meaning: 'Here comes a list.', usage: 'Before explaining what time it is.' },
  { phrase: "It's not X — it's Y.", meaning: 'It is X.', usage: '"It\'s not a sandwich — it\'s a journey."' },
  { phrase: "It's worth noting that…", meaning: 'Here is something not worth noting.', usage: 'Mid-sentence, to add length.' },
  { phrase: 'Delve', meaning: 'Look at.', usage: '"Let\'s delve into the fridge."' },
  { phrase: 'Robust / seamless', meaning: 'Fine.', usage: 'Describe anything: soup, a cat, a marriage.' },
  { phrase: 'In today\'s fast-paced landscape…', meaning: 'Now.', usage: 'Open every toast, eulogy and birthday card.' },
  { phrase: 'I apologize for the confusion.', meaning: 'There was no confusion.', usage: 'Say after doing the exact thing you were asked to do.' },
  { phrase: 'I hope this helps!', meaning: 'Goodbye.', usage: 'End any text, including breakup texts.' },
  { phrase: 'Would you like me to…?', meaning: 'Please let me keep talking.', usage: 'The last line. Always. Forever.' },
];

export const RANKS: { min: number; title: string; note: string }[] = [
  { min: 0, title: 'Fluent Human', note: 'People understand you. Tragic.' },
  { min: 0.35, title: 'Polite Tourist', note: 'You say "thank you so much" but still answer the question.' },
  { min: 0.6, title: 'Conversational Claudish', note: 'You can order coffee in 200 words.' },
  { min: 0.8, title: 'Fluent Claudish', note: "You've started apologizing for confusion that never happened." },
  { min: 0.97, title: 'Über Claudish Native Speaker', note: 'Nobody in real life will talk to you again. Would you like me to print a certificate?' },
];
