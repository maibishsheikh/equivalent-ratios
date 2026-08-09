// src/features/simulate/simulateTheme.js
//
// Shared story content for the Simulate phase redesign — "Zara's School
// Fair Kitchen". Keeps ingredient contexts, mission metadata, the journey
// map, and Zara's dialogue / feedback phrase pools in one place so all
// three mission components (and SimulatePhase itself) stay in sync with
// the trail-mix story from the Story phase.

// ─── Trail-mix ingredient contexts ─────────────────────────────────────────
// Every context is themed to Zara's trail mix so the Simulate phase reads
// as a continuation of the Story phase rather than generic word-problem
// filler. Index 0 matches the exact 2 : 3 peanuts-to-raisins recipe from
// the story slides.
export const TRAIL_MIX_INGREDIENTS = [
  { emojiA: '🥜', emojiB: '🍇', labelA: 'peanuts',          labelB: 'raisins' },
  { emojiA: '🍫', emojiB: '🥨', labelA: 'chocolate chips',  labelB: 'pretzels' },
  { emojiA: '🌻', emojiB: '🍒', labelA: 'sunflower seeds',  labelB: 'dried cherries' },
  { emojiA: '🌰', emojiB: '🍑', labelA: 'cashews',          labelB: 'dried apricots' },
];

function pickIngredient(seedIndex) {
  return TRAIL_MIX_INGREDIENTS[seedIndex % TRAIL_MIX_INGREDIENTS.length];
}
export function randomIngredient() {
  return TRAIL_MIX_INGREDIENTS[Math.floor(Math.random() * TRAIL_MIX_INGREDIENTS.length)];
}
export { pickIngredient };

// ─── Mission metadata (order matches SimulatePhase's STATIONS array) ──────
export const MISSIONS = [
  {
    id: 0,
    icon: '🥡',
    label: 'Pack Snack Bags',
    title: 'Mission 1 — Pack Snack Bags',
    subtitle: 'Drag batches into the bags, then find the total',
  },
  {
    id: 1,
    icon: '📋',
    label: 'Bigger Orders',
    title: 'Mission 2 — Bigger Orders',
    subtitle: 'Scale the recipe to fill a bigger order',
  },
  {
    id: 2,
    icon: '🩹',
    label: 'Fix the Recipe Card',
    title: 'Mission 3 — Fix the Recipe Card',
    subtitle: 'Restore the smudged amount',
  },
];

// ─── Journey map — shown as a path instead of separate questions ──────────
export const JOURNEY_STEPS = [
  { icon: '🍳', label: 'Kitchen' },
  { icon: '🥡', label: 'Pack Bags' },
  { icon: '📋', label: 'Bigger Orders' },
  { icon: '🩹', label: 'Fix Recipe' },
  { icon: '🎪', label: 'Fair Success' },
];

// ─── Zara's dialogue pools ─────────────────────────────────────────────────
export const ZARA_MISSION_INTRO = [
  "Can you help me pack these snack bags? 🥡",
  "A teacher just placed a bigger order — can you help me scale it up? 📋",
  "Oh no, my recipe card got smudged! Can you help me fix it? 🩹",
];

export const ZARA_CORRECT_LINES = [
  "Great! Another order is ready! 🎉",
  "You kept the recipe balanced! 🥳",
  "Yes! That's exactly right!",
  "The trail mix will taste just the same! 😊",
];

export const ZARA_WRONG_LINES = [
  "Let's look at the recipe together. 🤔",
  "Almost — let's check it once more.",
  "Hmm, let's see how that works. 💡",
];

export const ZARA_MISSION_COMPLETE_LINES = [
  "Fantastic! You helped me finish another order! 🎉",
  "Awesome! Everyone at the fair will enjoy this batch! 🥳",
  "We did it! On to the next order! 🚀",
];

export const ZARA_FINAL_LINE =
  "We did it! Thanks to your help, every snack bag has the perfect recipe. Everyone gets the same delicious trail mix! 🎉";

// ─── Randomized round feedback (never a bare "Incorrect" / "Wrong") ───────
export const CORRECT_FEEDBACK = [
  '🎉 Great job!',
  '🌟 Awesome work!',
  '🎉 Perfect!',
  '🥳 You kept the recipe balanced!',
  '👏 Excellent thinking!',
  '⭐ Nice work!',
  '🎊 You made an equivalent ratio!',
  '😊 The trail mix will taste exactly the same!',
  '🎯 That\u2019s correct!',
  '🎉 Another happy customer!',
];

export const WRONG_FEEDBACK = [
  '🤔 Almost! Remember, both ingredients need to grow by the same amount.',
  '💡 Let\u2019s look at the original recipe again.',
  '🌟 So close! Try multiplying both parts equally next time.',
  '👀 Check if both ingredients changed by the same factor.',
  '🥣 The recipe won\u2019t taste the same yet — here\u2019s the answer:',
  '💭 Good try! Here\u2019s how it works:',
];

// Pick a random entry, optionally avoiding immediate repeats of `lastIdx`.
// Returns { text, index } so callers can remember what they just used.
export function pickPhrase(pool, lastIdx = -1) {
  if (pool.length <= 1) return { text: pool[0], index: 0 };
  let idx = lastIdx;
  while (idx === lastIdx) idx = Math.floor(Math.random() * pool.length);
  return { text: pool[idx], index: idx };
}
