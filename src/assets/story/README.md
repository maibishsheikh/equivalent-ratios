# Story slide art brief — "Zara's Trail Mix Recipe"

Replace `1.png` – `4.png` in this folder with final artwork. Each file is
imported directly by `src/features/story/StoryPhase.jsx`.

## Image specs
- **Size: 2000 × 800 px** (landscape, ~2.5 : 1) — matches the reference
  module's shipped story images exactly.
- Format: PNG (or JPG), landscape orientation.
- The frame that displays these images is CSS-capped at `max-width: 660px`
  with a fixed height of **210px on desktop, 175px on tablets (≤768px),
  and 140px on phones (≤480px)**, using `object-fit: cover`. Keep the main
  subject centred, since the sides/top/bottom may be cropped on narrow
  screens — avoid putting important detail near the edges.
- Rounded top corners are applied automatically by CSS — no need to bake
  those into the artwork.

## Scene briefs

**1.png — "Zara's Trail Mix Recipe"**
Zara (young baker, apron, mixing bowl) in a warm kitchen, looking at a
recipe card that reads "2 cups peanuts : 3 cups raisins". Bags of peanuts
and raisins on the counter. Curious, thoughtful expression — she's
wondering how to make a bigger batch.

**2.png — "Equivalent Ratios!"**
Split-scene or before/after: a small bowl (2 peanuts : 3 raisins) next to
a bigger bowl (6 peanuts : 9 raisins), connected by a "×3" arrow. Bright,
"aha!" moment lighting — Milo pointing at the scaled-up bowl.

**3.png — "The Scaling Secret"**
Zara and Milo at a table with a simple scaling chart/table drawn on paper
(batch ×1, ×2, ×3 columns), Tally the owl perched nearby looking on
encouragingly. Warm, focused "figuring it out together" mood.

**4.png — "Let's Scale Together!"**
Zara at the school fair table, trail mix bags lined up, big smile,
giving a thumbs-up or high-five to Milo. Tally the owl flying above with
a small "✓" or star. Celebratory, bright colour palette.

## Placeholders
Until final art is ready, this folder ships with generated placeholder
images at the correct 2000×800px size (solid gradient background + slide
title) so the module runs and displays correctly out of the box.
