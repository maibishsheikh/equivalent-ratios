# Ratio Using Equivalent Ratios — Grade 5 Math Module

Intellia Global · Singapore MOE-aligned gamified math module, built on the
shared five-phase reference architecture (Wonder → Story → Simulate →
Practice → Reflect).

Story theme: **"Zara's Trail Mix Recipe"** — Zara scales a trail-mix recipe
for the school fair, teaching equivalent ratios through recipe scaling.
Characters: Zara (baker), Milo (friend), Tally the Owl 🦉 (mascot).

## Setup

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
```

## Audio narration

This module ships with **no pre-generated audio** — `src/utils/audioMap.js`
is empty. To generate static narration:

1. Add `VITE_ELEVENLABS_API_KEY=your_key` to a `.env.local` file at the
   project root.
2. Run `node scripts/generate_audio.js` (or `npm run generate-audio`).

This hits the ElevenLabs API for every phrase in `scripts/generate_audio.js`,
saves `.mp3` files into `public/assets/audio/`, and rewrites `audioMap.js`.
Without a key, narration silently falls back to on-the-fly ElevenLabs
generation if a key is present at runtime, or is skipped entirely — there
is no browser Web Speech API fallback, by design.

Run `node scripts/clean_audio.js` afterwards to remove any orphaned `.mp3`
files no longer referenced in `audioMap.js`.

## Story images

Placeholder images ship in `src/assets/story/1.png`–`4.png` at **2000×800px**
(matching the reference module's shipped image size). The display frame is
CSS-capped at 660px max-width × 210px height (175px on tablets, 140px on
phones), `object-fit: cover`. See `src/assets/story/README.md` for the full
per-slide art brief and generation specs.

## What's new vs. the reference module

- **Topic:** Grade 5 equivalent ratios (scaling, simplifying, missing-term
  proportions) — replacing Grade 2 multiplication via equal groups.
- **"Play" phase relabelled "Practice"** throughout the UI (internal phase
  key `play` is unchanged for backward compatibility).
- **New visual components:** `RatioGroupsGrid.jsx` (repeated-batch ratio
  visual) and `EquivalentRatioDiagram.jsx` (original-ratio / ×scale-factor /
  equivalent-ratio diagram), replacing the equal-groups array/diagram pair.
- **3 new Simulate stations:** Group & Scale, Ratio Scale Builder, Write the
  Ratio — logically adapted to the topic rather than mirroring the
  reference's exact station mechanics.
- **10-type / 100-question procedural bank** covering equivalent-ratio
  scaling, simplifying, proportion word problems, true/false checks, and
  picture matching, distributed across 3 difficulty levels and 10 worlds.
- **Larger fonts and touch targets** across option buttons, question text,
  the number pad, and ratio diagrams for Grade 5 visibility, with matching
  responsive scaling at tablet and phone breakpoints.
