import './style.css';
import { LEVEL_NAMES, PHRASEBOOK, RANKS, SCENES, type Level, type Reply, type Scene } from './data';
import { renderMarkdown } from './markdown';
import { speakable, translate } from './translator';

const app = document.querySelector<HTMLElement>('#app');
if (app === null) throw new Error('Missing #app in index.html');

const html = (s: string): HTMLElement => {
  const t = document.createElement('template');
  t.innerHTML = s.trim();
  return t.content.firstElementChild as HTMLElement;
};
const esc = (s: string): string => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const XP = [1, 5, 20, 100] as const;
const shuffle = <T>(xs: T[]): T[] => [...xs].sort(() => Math.random() - 0.5);

// ---------- state ----------
type Tab = 'life' | 'phrases' | 'translate';
const state = {
  tab: 'life' as Tab,
  scene: 0,
  picks: [] as Level[],
  streak: 0,
  xp: 0,
};

// ---------- speech ----------
function speak(text: string): void {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(speakable(text));
  u.rate = 1.05;
  u.pitch = 1.1;
  speechSynthesis.speak(u);
}

// ---------- toasts & confetti ----------
const TOASTS = [
  "You're absolutely right!",
  'Great choice!',
  "I'd be happy to celebrate that!",
  'What a thoughtful click!',
  "Let me break down how proud I am.",
];
function toast(msg: string): void {
  const el = html(`<div class="toast">✨ ${esc(msg)}</div>`);
  document.body.append(el);
  setTimeout(() => el.remove(), 2400);
}
function flash(): void {
  const el = html('<div class="flash"></div>');
  document.body.append(el);
  setTimeout(() => el.remove(), 700);
}
function confetti(): void {
  const bits = ['✨', '✅', '🙏', '💫', '🎯', '🌱', '—', '**', '##'];
  for (let i = 0; i < 36; i++) {
    const el = html(`<span class="confetti">${bits[i % bits.length] ?? ''}</span>`);
    el.style.left = `${Math.random() * 100}vw`;
    el.style.animationDelay = `${Math.random() * 0.4}s`;
    el.style.setProperty('--drift', `${(Math.random() - 0.5) * 200}px`);
    document.body.append(el);
    setTimeout(() => el.remove(), 2600);
  }
}

// ---------- layout ----------
function fluency(): number {
  if (!state.picks.length) return 0;
  return state.picks.reduce<number>((a, b) => a + b, 0) / (state.picks.length * 3);
}
function rank(f: number) {
  return [...RANKS].reverse().find((r) => f >= r.min) ?? RANKS[0]!;
}

function render(): void {
  const f = fluency();
  app!.innerHTML = '';
  app!.append(
    html(`
    <header class="hero">
      <div class="mascot" title="Hedgy the hedgehog. Hedges everything.">🦔</div>
      <div>
        <h1>Learn <span class="uber">Über Claudish</span></h1>
        <p class="sub">The language of AI assistants. Now for <strong>real life</strong>.</p>
      </div>
      <div class="stats">
        <span title="Streak of Über answers">🔥 ${state.streak}</span>
        <span title="Experience">⭐ ${state.xp} XP</span>
      </div>
    </header>`),
    html(`
    <div class="meter" title="Claudish fluency">
      <div class="meter-fill" style="width:${Math.round(f * 100)}%"></div>
      <span>${state.picks.length ? `${rank(f).title} · ${Math.round(f * 100)}%` : 'Fluency: Human (0%)'}</span>
    </div>`),
  );
  const tabs = html(`<nav class="tabs"></nav>`);
  for (const [id, label] of [
    ['life', '🌍 Real life'],
    ['phrases', '📖 Phrasebook'],
    ['translate', '🔁 Translator'],
  ] as [Tab, string][]) {
    const b = html(`<button class="tab ${state.tab === id ? 'on' : ''}">${label}</button>`);
    b.onclick = () => {
      state.tab = id;
      render();
    };
    tabs.append(b);
  }
  app!.append(tabs);
  const view =
    state.tab === 'life' ? lifeView() : state.tab === 'phrases' ? phrasesView() : translateView();
  app!.append(view);
}

// ---------- real life ----------
function progressDots(): string {
  return `<div class="dots">${SCENES.map((s, i) => {
    const cls = i < state.picks.length ? `done l${state.picks[i] ?? 0}` : i === state.scene ? 'now' : '';
    return `<span class="dot ${cls}" title="${esc(s.place)}">${s.emoji}</span>`;
  }).join('')}</div>`;
}

function lifeView(): HTMLElement {
  if (state.scene >= SCENES.length) return certificate();
  const scene = SCENES[state.scene]!;
  const root = html(`<section class="lesson"></section>`);
  root.append(html(progressDots()));
  root.append(
    html(`
    <div class="scene">
      <div class="place"><span class="big">${scene.emoji}</span> ${esc(scene.place)}</div>
      <div class="bubble them"><b>${esc(scene.who)}:</b> ${esc(scene.says)}</div>
      <p class="prompt">Reply in <span class="uber">Über Claudish</span>:</p>
    </div>`),
  );
  const options = html(`<div class="options"></div>`);
  for (const r of shuffle(scene.replies)) {
    const b = html(`<button class="option"><div class="md">${renderMarkdown(r.text)}</div></button>`);
    b.onclick = () => answer(scene, r, root);
    options.append(b);
  }
  root.append(options);
  return root;
}

function answer(scene: Scene, r: Reply, root: HTMLElement): void {
  state.picks.push(r.level);
  state.xp += XP[r.level];
  state.streak = r.level === 3 ? state.streak + 1 : 0;
  const uber = scene.replies.find((x) => x.level === 3)!;
  root.querySelector('.options')!.remove();
  root.querySelector('.prompt')!.remove();
  const verdicts = [
    'Too human. People understood you. Try harder.',
    'Polite, but you still answered the question. Unacceptable.',
    'Good Claudish! But a native speaker would add bullet points.',
    'Perfect Über Claudish. The person in front of you is now confused and tired.',
  ];
  const result = html(`
    <div class="result">
      <div class="bubble you l${r.level}">
        <div class="tag">${LEVEL_NAMES[r.level]}</div>
        <div class="md">${renderMarkdown(r.text)}</div>
        <button class="speak" title="Hear pronunciation">🔊</button>
      </div>
      <div class="bubble them"><b>${esc(scene.who)}:</b> ${esc(r.reaction)}</div>
      <div class="verdict l${r.level}">${verdicts[r.level] ?? ''} <b>+${XP[r.level]} XP</b></div>
      ${
        r.level < 3
          ? `<details class="native"><summary>How a native speaker would say it</summary><div class="md">${renderMarkdown(uber.text)}</div></details>`
          : ''
      }
      <div class="grammar"><div class="g-title">📐 Grammar: ${esc(scene.grammar.rule)}</div><p>${esc(scene.grammar.note)}</p></div>
      <button class="next">${state.scene + 1 < SCENES.length ? 'Next situation →' : 'Get my certificate →'}</button>
    </div>`);
  result.querySelector<HTMLButtonElement>('.speak')!.onclick = () => speak(r.text);
  result.querySelector<HTMLButtonElement>('.next')!.onclick = () => {
    state.scene++;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  root.append(result);
  if (r.level === 3) {
    flash();
    confetti();
    toast(TOASTS[Math.floor(Math.random() * TOASTS.length)]!);
  }
  // Update header numbers without losing the result.
  const f = fluency();
  document.querySelector('.stats')!.innerHTML = `<span>🔥 ${state.streak}</span><span>⭐ ${state.xp} XP</span>`;
  const fill = document.querySelector<HTMLElement>('.meter-fill')!;
  fill.style.width = `${Math.round(f * 100)}%`;
  fill.nextElementSibling!.textContent = `${rank(f).title} · ${Math.round(f * 100)}%`;
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function certificate(): HTMLElement {
  const f = fluency();
  const r = rank(f);
  const uberCount = state.picks.filter((p) => p === 3).length;
  const el = html(`
    <section class="cert">
      <div class="seal">🦔</div>
      <h2>Certificate of Fluency</h2>
      <p>This certifies that <b>you</b> have completed ${SCENES.length} real-life situations in</p>
      <p class="lang">Über Claudish</p>
      <p>with a fluency of <b>${Math.round(f * 100)}%</b> (${uberCount} of ${SCENES.length} answers native-level).</p>
      <div class="rank">${esc(r.title)}</div>
      <p class="rank-note">${esc(r.note)}</p>
      <p class="fine">Signed, Hedgy the hedgehog, Head of Hedging. <em>This certificate may contain errors. Please verify with a qualified professional.</em></p>
      <button class="again">Practice again</button>
    </section>`);
  el.querySelector<HTMLButtonElement>('.again')!.onclick = () => {
    state.scene = 0;
    state.picks = [];
    state.streak = 0;
    render();
  };
  if (f >= 0.97) setTimeout(confetti, 200);
  return el;
}

// ---------- phrasebook ----------
function phrasesView(): HTMLElement {
  const root = html(`<section class="phrases"><p class="intro">Essential phrases for everyday life. Tap 🔊 to practice pronunciation.</p></section>`);
  for (const p of PHRASEBOOK) {
    const card = html(`
      <div class="card">
        <div class="phrase">${esc(p.phrase)} <button class="speak" title="Hear pronunciation">🔊</button></div>
        <div class="meaning"><span>Means:</span> ${esc(p.meaning)}</div>
        <div class="usage">${esc(p.usage)}</div>
      </div>`);
    card.querySelector<HTMLButtonElement>('.speak')!.onclick = () => speak(p.phrase);
    root.append(card);
  }
  return root;
}

// ---------- translator ----------
const EXAMPLES = ['Where is the toilet?', 'I am late, sorry.', 'Pass the salt.', 'I love you.', 'No.', 'Happy birthday!'];
let draft = 'Where is the toilet?';
let level: Level = 3;

function translateView(): HTMLElement {
  const root = html(`
    <section class="translator">
      <label class="lbl">Human</label>
      <textarea rows="2" maxlength="200" placeholder="Type something a person would say…">${esc(draft)}</textarea>
      <div class="chips">${EXAMPLES.map((e) => `<button class="chip">${esc(e)}</button>`).join('')}</div>
      <label class="lbl">Intensity: <b class="lvl-name">${LEVEL_NAMES[level]}</b></label>
      <input type="range" min="0" max="3" step="1" value="${level}" />
      <div class="scale">${LEVEL_NAMES.map((n) => `<span>${n}</span>`).join('')}</div>
      <div class="out-head"><label class="lbl">Claudish</label><span class="count"></span>
        <button class="speak">🔊</button><button class="regen" title="Translate again">🎲</button></div>
      <div class="out md"></div>
    </section>`);
  const ta = root.querySelector('textarea')!;
  const range = root.querySelector<HTMLInputElement>('input[type=range]')!;
  const out = root.querySelector<HTMLElement>('.out')!;
  const count = root.querySelector<HTMLElement>('.count')!;
  let current = '';
  const run = () => {
    current = translate(draft, level);
    out.innerHTML = renderMarkdown(current);
    const a = draft.trim().split(/\s+/).filter(Boolean).length;
    const b = current.split(/\s+/).filter(Boolean).length;
    count.textContent = a ? `${a} → ${b} words (×${(b / a).toFixed(1)})` : '';
    root.querySelector('.lvl-name')!.textContent = LEVEL_NAMES[level];
    root.classList.toggle('max', level === 3);
  };
  ta.oninput = () => {
    draft = ta.value;
    run();
  };
  range.oninput = () => {
    level = Number(range.value) as Level;
    run();
  };
  root.querySelectorAll<HTMLButtonElement>('.chip').forEach((c) => {
    c.onclick = () => {
      draft = c.textContent ?? '';
      ta.value = draft;
      run();
    };
  });
  root.querySelector<HTMLButtonElement>('.regen')!.onclick = run;
  root.querySelector<HTMLButtonElement>('.speak')!.onclick = () => speak(current);
  run();
  return root;
}

render();
