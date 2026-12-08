# Learn Über Claudish — in real life

Day 8 of [Advent of AI Slop](https://advent-of-slop.quesma.com): learning languages.

**Live:** https://nablaone.github.io/advent-of-slop-08-learning-languages/

A language course for Claudish, the language of AI assistants, at its most extreme level, Über Claudish, used in
real life. A barista, an Uber driver, a doctor, a first date, a mother-in-law, a traffic warden and Santa talk to
you. Pick a reply from Human to Über Claudish and see how they react. Each situation teaches one grammar rule
(the Unrequested Menu, the Pre-emptive Apology, Chain of Thought…). At the end you get a fluency certificate.

- **Phrasebook**: essential phrases ("You're absolutely right!", "delve", "I hope this helps!") and what they
  really mean.
- **Translator**: type plain English and choose the intensity, from Human to Über Claudish. Rule-based, so no API
  calls.
- **Pronunciation**: 🔊 reads Claudish aloud with the browser's own speech synthesis.

## Sources

- No external data, pictures or sounds. Mascot and icons are system emoji. Speech uses the browser's
  [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis).
- All scenes, phrases and the translator rules were written for this page.

## How it was made

Built with Claude Code (agent) running Claude Opus 5.5 (model), in one session, from a short conversation that
went from "Star Wars" to "Claudish" to "Über Claudish, but in real life". Tokens used: not measured.

```sh
pnpm install
pnpm dev      # http://localhost:5173/
pnpm build
```
