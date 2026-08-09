// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types, 10 worlds
// Topic: Equivalent Ratios (Grade 5)
import { BADGES, WORLDS } from '../../config/worlds.config.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function gcd(x, y) {
  x = Math.abs(x); y = Math.abs(y);
  while (y) { [x, y] = [y, x % y]; }
  return x || 1;
}

// Base ratio (a:b) + scale factor (k) → equivalent ratio (c:d)
function generateRatioNumbers(diff, variant = 'standard') {
  let a, b, k;
  if (variant === 'larger') {
    if (diff === 1) { a = randInt(2, 6); b = randInt(2, 6); k = randInt(3, 5); }
    else if (diff === 2) { a = randInt(3, 9); b = randInt(3, 9); k = randInt(4, 7); }
    else { a = randInt(4, 12); b = randInt(4, 12); k = randInt(5, 8); }
  } else {
    if (diff === 1) { a = randInt(2, 5); b = randInt(2, 5); k = randInt(2, 3); }
    else if (diff === 2) { a = randInt(2, 8); b = randInt(2, 8); k = randInt(2, 4); }
    else { a = randInt(3, 12); b = randInt(3, 12); k = randInt(3, 6); }
  }
  return { a, b, k, c: a * k, d: b * k };
}

// Base ratio guaranteed already in simplest form (gcd(a,b) === 1) — used by
// the "simplify" question type, where k doubles as the true GCF of c and d.
function generateSimplifiableRatio(diff) {
  const range = diff === 1 ? 5 : diff === 2 ? 7 : 9;
  const kRange = diff === 1 ? [2, 4] : diff === 2 ? [2, 6] : [3, 8];
  let a, b;
  do {
    a = randInt(2, range);
    b = randInt(2, range);
  } while (gcd(a, b) !== 1);
  const k = randInt(kRange[0], kRange[1]);
  return { a, b, k, c: a * k, d: b * k };
}

function generateDistractors(correct, min, max) {
  const opts = new Set([correct]);
  const offsets = [1, 2, 3, -1, -2, -3, 5, -5];
  const shuffled = shuffleArray(offsets);
  for (const off of shuffled) {
    if (opts.size >= 4) break;
    const candidate = correct + off;
    if (candidate >= min && candidate <= max && candidate !== correct) opts.add(candidate);
  }
  while (opts.size < 4) opts.add(randInt(min, Math.max(max, correct + 6)));
  return shuffleArray([...opts]);
}

// Distractor "batch" triples (k×a×b) for the exact-match visual question —
// each nudges one dimension by ±1 so only one option matches exactly.
function generateBatchDistractors(k, a, b) {
  const triples = new Set([`${k}x${a}x${b}`]);
  const tryAdd = (kk, aa, bb) => {
    if (kk >= 1 && kk <= 5 && aa >= 1 && aa <= 6 && bb >= 1 && bb <= 6) triples.add(`${kk}x${aa}x${bb}`);
  };
  tryAdd(k + 1, a, b);
  tryAdd(k > 1 ? k - 1 : k + 2, a, b);
  tryAdd(k, a + 1, b);
  tryAdd(k, a, b + 1);
  tryAdd(k, a > 1 ? a - 1 : a + 1, b);
  while (triples.size < 4) tryAdd(randInt(1, 4), randInt(1, 5), randInt(1, 5));
  return shuffleArray([...triples]).slice(0, 4);
}

const englishNames = ['Emma', 'James', 'Oliver', 'Sophie', 'Lucas', 'Mia', 'Noah',
  'Ava', 'Ethan', 'Grace', 'Henry', 'Lily', 'Zara', 'Chloe', 'Ryan', 'Milo'];
const femaleNames = ['Emma', 'Sophie', 'Mia', 'Ava', 'Grace', 'Lily', 'Chloe', 'Zara'];
function pronoun(name) { return femaleNames.includes(name) ? 'she' : 'he'; }

const RATIO_CONTEXTS = [
  { itemA: 'red counters',   itemB: 'blue counters',  emojiA: '🔴', emojiB: '🔵' },
  { itemA: 'cups of flour',  itemB: 'cups of sugar',  emojiA: '🌾', emojiB: '🍬' },
  { itemA: 'boys',           itemB: 'girls',          emojiA: '👦', emojiB: '👧' },
  { itemA: 'red paint',      itemB: 'yellow paint',   emojiA: '🔴', emojiB: '🟡' },
  { itemA: 'apples',         itemB: 'oranges',        emojiA: '🍎', emojiB: '🍊' },
  { itemA: 'cups of juice',  itemB: 'cups of water',  emojiA: '🧃', emojiB: '💧' },
  { itemA: 'stickers',       itemB: 'pencils',        emojiA: '⭐', emojiB: '✏️' },
];

// Per-world themed context pools, keyed by world id (see worlds.config.js).
// Each world's questions should feel like they belong to that world, so the
// item pairs used in word problems / picture-grouping / batch-matching
// questions are drawn from here instead of the generic pool above.
const WORLD_CONTEXTS = {
  0: [ // Candy Land 🍬
    { itemA: 'gummy bears',    itemB: 'lollipops',      emojiA: '🐻', emojiB: '🍭' },
    { itemA: 'chocolate bars', itemB: 'candy canes',    emojiA: '🍫', emojiB: '🍬' },
    { itemA: 'jellybeans',     itemB: 'lollipops',      emojiA: '🍬', emojiB: '🍭' },
  ],
  1: [ // Jungle Trek 🌴
    { itemA: 'bananas',        itemB: 'coconuts',       emojiA: '🍌', emojiB: '🥥' },
    { itemA: 'monkeys',        itemB: 'parrots',        emojiA: '🐒', emojiB: '🦜' },
    { itemA: 'palm leaves',    itemB: 'vines',          emojiA: '🌿', emojiB: '🌱' },
  ],
  2: [ // Ocean Deep 🌊
    { itemA: 'fish',           itemB: 'seashells',      emojiA: '🐟', emojiB: '🐚' },
    { itemA: 'octopuses',      itemB: 'crabs',          emojiA: '🐙', emojiB: '🦀' },
    { itemA: 'starfish',       itemB: 'bubbles',        emojiA: '⭐', emojiB: '💧' },
  ],
  3: [ // Sky Islands ☁️
    { itemA: 'clouds',         itemB: 'raindrops',      emojiA: '☁️', emojiB: '💧' },
    { itemA: 'kites',          itemB: 'balloons',       emojiA: '🪁', emojiB: '🎈' },
    { itemA: 'feathers',       itemB: 'stars',          emojiA: '🪶', emojiB: '⭐' },
  ],
  4: [ // Volcano Peak 🌋
    { itemA: 'lava bombs',     itemB: 'smoke puffs',    emojiA: '🌋', emojiB: '💨' },
    { itemA: 'fireballs',      itemB: 'embers',         emojiA: '🔥', emojiB: '✨' },
    { itemA: 'magma rocks',    itemB: 'ash puffs',      emojiA: '🪨', emojiB: '💨' },
  ],
  5: [ // Space Station 🚀
    { itemA: 'rockets',        itemB: 'satellites',     emojiA: '🚀', emojiB: '🛰️' },
    { itemA: 'stars',          itemB: 'planets',        emojiA: '⭐', emojiB: '🪐' },
    { itemA: 'asteroids',      itemB: 'comets',         emojiA: '🪨', emojiB: '☄️' },
  ],
  6: [ // Dragon Cave 🐉
    { itemA: 'gold coins',     itemB: 'gems',           emojiA: '🪙', emojiB: '💎' },
    { itemA: 'dragon eggs',    itemB: 'treasure boxes', emojiA: '🥚', emojiB: '📦' },
    { itemA: 'rubies',         itemB: 'sapphires',      emojiA: '🔴', emojiB: '🔵' },
  ],
  7: [ // Crystal Tower 💎
    { itemA: 'blue crystals',  itemB: 'purple crystals', emojiA: '🔷', emojiB: '🔮' },
    { itemA: 'crystals',       itemB: 'gems',           emojiA: '💎', emojiB: '🔮' },
    { itemA: 'diamonds',       itemB: 'sapphires',      emojiA: '💎', emojiB: '🔷' },
  ],
  8: [ // Rainbow Bridge 🌈
    { itemA: 'red paint',      itemB: 'yellow paint',   emojiA: '🔴', emojiB: '🟡' },
    { itemA: 'blue paint',     itemB: 'green paint',    emojiA: '🔵', emojiB: '🟢' },
    { itemA: 'rainbow stars',  itemB: 'sparkles',       emojiA: '🌟', emojiB: '✨' },
  ],
  9: [ // Number Palace 🏰
    { itemA: 'gold coins',     itemB: 'crowns',         emojiA: '🪙', emojiB: '👑' },
    { itemA: 'number tiles',   itemB: 'counters',       emojiA: '🔢', emojiB: '🔴' },
    { itemA: 'stars',          itemB: 'medals',         emojiA: '⭐', emojiB: '🏅' },
  ],
};

function pickWorldContext(worldId) {
  const pool = WORLD_CONTEXTS[worldId];
  return pool ? pick(pool) : pick(RATIO_CONTEXTS);
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// Q1: Ratio-groups diagram — find the total of one term
function genQ1(id, diff, worldId) {
  const { a, b, k, c, d } = generateRatioNumbers(diff);
  const ctx = pickWorldContext(worldId);
  const findC = Math.random() > 0.5;
  const total = findC ? c : d;
  const perBatch = findC ? a : b;
  const itemLabel = findC ? ctx.itemA : ctx.itemB;
  return {
    id, type: 'ratio_group_total', world: 0, difficulty: diff,
    a, b, k, c, d, missingSlot: findC ? 'c' : 'd',
    itemAEmoji: ctx.emojiA, itemBEmoji: ctx.emojiB,
    questionText: `Look at the equal ratio batches. There are ${k} batches, each with ${a} : ${b}. How many ${itemLabel} are there in total?`,
    visual: 'ratio_groups',
    hint1: `There are ${k} batches. Each batch has ${perBatch} ${itemLabel}.`,
    hint2: `Multiply ${k} × ${perBatch}.`,
    explanation: `${k} × ${a} = ${c} and ${k} × ${b} = ${d}. There are ${total} ${itemLabel} in total.`,
    options: generateDistractors(total, 0, 150),
    correctAnswer: total,
  };
}

// Q2: Equivalent ratio proportion — fill the blank
function genQ2(id, diff) {
  const { a, b, k, c, d } = generateRatioNumbers(diff);
  const findC = Math.random() > 0.5;
  return {
    id, type: 'equivalent_ratio_blank', world: 0, difficulty: diff,
    a, b, k, c, d, missingSlot: findC ? 'c' : 'd',
    questionText: findC ? `${a} : ${b}  =  ___ : ${d}` : `${a} : ${b}  =  ${c} : ___`,
    visual: 'sentence',
    hint1: `Both terms of the ratio are multiplied by the same number.`,
    hint2: findC ? `${b} × ${k} = ${d}, so multiply ${a} by ${k} too.` : `${a} × ${k} = ${c}, so multiply ${b} by ${k} too.`,
    explanation: `${a} : ${b} = ${c} : ${d}  (both terms × ${k}).`,
    options: generateDistractors(findC ? c : d, 1, 150),
    correctAnswer: findC ? c : d,
  };
}

// Q3: Picture ratio grouping — contextualised version of Q1
function genQ3(id, diff, worldId) {
  const { a, b, k, c, d } = generateRatioNumbers(diff);
  const ctx = pickWorldContext(worldId);
  const findC = Math.random() > 0.5;
  const total = findC ? c : d;
  const itemLabel = findC ? ctx.itemA : ctx.itemB;
  return {
    id, type: 'picture_ratio_grouping', world: 0, difficulty: diff,
    a, b, k, c, d, missingSlot: findC ? 'c' : 'd',
    itemAEmoji: ctx.emojiA, itemBEmoji: ctx.emojiB,
    questionText: `Look at the picture: ${k} equal batches of ${ctx.emojiA} to ${ctx.emojiB}. How many ${itemLabel} in total?`,
    visual: 'ratio_groups',
    hint1: `Count the batches, then count the ${itemLabel} in one batch.`,
    hint2: `${k} batches of ${findC ? a : b} — add that many times, or multiply.`,
    explanation: `${k} × ${findC ? a : b} = ${total}.`,
    options: generateDistractors(total, 0, 150),
    correctAnswer: total,
  };
}

// Q4: Word problem — proportion in a real-life context
function genQ4(id, diff, worldId) {
  const { a, b, k, c, d } = generateRatioNumbers(diff);
  const name = pick(englishNames);
  const ctx = pickWorldContext(worldId);
  return {
    id, type: 'word_problem', world: 0, difficulty: diff,
    a, b, k, c, d, missingSlot: 'd',
    itemAEmoji: ctx.emojiA, itemBEmoji: ctx.emojiB,
    questionText: `${name} mixes ${ctx.itemA} and ${ctx.itemB} in a ratio of ${a} : ${b}. If ${pronoun(name)} uses ${c} ${ctx.itemA}, how many ${ctx.itemB} does ${pronoun(name)} need?`,
    visual: 'ratio_diagram',
    hint1: `${a} : ${b} = ${c} : ___`,
    hint2: `${c} ÷ ${a} = ${k}, so multiply ${b} by ${k} too.`,
    explanation: `${a} : ${b} = ${c} : ${d}. ${name} needs ${d} ${ctx.itemB}.`,
    options: generateDistractors(d, 0, 150),
    correctAnswer: d,
  };
}

// Q5: Scale-factor link — find the multiplier between two equivalent ratios
function genQ5(id, diff) {
  const { a, b, k, c, d } = generateRatioNumbers(diff);
  return {
    id, type: 'scale_factor_find', world: 0, difficulty: diff,
    a, b, k, c, d, missingSlot: 'k',
    questionText: `${a} : ${b} is scaled up to ${c} : ${d}. What number were both terms multiplied by?`,
    visual: 'ratio_diagram',
    hint1: `Look at how ${a} became ${c}.`,
    hint2: `${c} ÷ ${a} = ?`,
    explanation: `${a} × ${k} = ${c} and ${b} × ${k} = ${d}, so the scale factor is ${k}.`,
    options: generateDistractors(k, 2, 12),
    correctAnswer: k,
  };
}

// Q6: True / False — is the second ratio equivalent to the first?
function genQ6(id, diff) {
  const { a, b, k, c, d } = generateRatioNumbers(diff);
  const isTrue = Math.random() > 0.5;
  let displayC = c, displayD = d;
  if (!isTrue) {
    const bump = Math.random() > 0.5 ? Math.max(1, Math.round(d * 0.2)) : -Math.max(1, Math.round(d * 0.2));
    displayD = Math.max(1, d + bump);
    if (displayD === d) displayD += 1;
  }
  return {
    id, type: 'true_false', world: 0, difficulty: diff,
    a, b, k, c: displayC, d: displayD, missingSlot: 'none',
    questionText: `Is this correct? ${a} : ${b}  =  ${displayC} : ${displayD}`,
    visual: 'sentence',
    hint1: `Check: does ${a} × ? = ${displayC}? Does ${b} × the same number = ${displayD}?`,
    hint2: `${a} × ${k} = ${c} and ${b} × ${k} = ${d}.`,
    explanation: `${a} : ${b} = ${c} : ${d}, so the statement is ${isTrue ? 'True ✓' : 'False ✗'}.`,
    options: ['True', 'False'],
    correctAnswer: isTrue ? 'True' : 'False',
  };
}

// Q7: Match the batches — which picture shows exactly k batches of a:b?
function genQ7(id, diff, worldId) {
  const k = randInt(2, 4);
  const a = randInt(1, diff === 1 ? 3 : 4);
  const b = randInt(1, diff === 1 ? 3 : 4);
  const ctx = pickWorldContext(worldId);
  return {
    id, type: 'match_ratio_batches', world: 0, difficulty: diff,
    a, b, k, c: a * k, d: b * k, missingSlot: 'none',
    itemAEmoji: ctx.emojiA, itemBEmoji: ctx.emojiB,
    questionText: `Which picture shows ${k} equal batches, each with ${a} : ${b}?`,
    visual: 'ratio_batch_options',
    hint1: `Count the batches first — there should be ${k}.`,
    hint2: `Then check each batch — it should have ${a} : ${b}.`,
    explanation: `The correct picture has ${k} batches, each with ${a} : ${b}.`,
    options: generateBatchDistractors(k, a, b),
    correctAnswer: `${k}x${a}x${b}`,
  };
}

// Q8: Simplify a ratio to its simplest form
function genQ8(id, diff) {
  const { a, b, k, c, d } = generateSimplifiableRatio(diff);
  const findA = Math.random() > 0.5;
  return {
    id, type: 'simplify_ratio', world: 0, difficulty: diff,
    a, b, k, c, d, missingSlot: findA ? 'a' : 'b',
    questionText: `Simplify ${c} : ${d} to its simplest form. What is the ${findA ? 'first' : 'second'} term?`,
    visual: 'sentence',
    hint1: `Find the greatest number that divides both ${c} and ${d}.`,
    hint2: `${c} ÷ ${k} = ${a} and ${d} ÷ ${k} = ${b}.`,
    explanation: `The greatest common factor of ${c} and ${d} is ${k}. Simplest form: ${a} : ${b}.`,
    options: generateDistractors(findA ? a : b, 1, 14),
    correctAnswer: findA ? a : b,
  };
}

// Q9: Larger equivalent ratios (extension, bigger scale factors/products)
function genQ9(id, diff) {
  const { a, b, k, c, d } = generateRatioNumbers(diff, 'larger');
  const findC = Math.random() > 0.5;
  return {
    id, type: 'larger_scale_ratios', world: 0, difficulty: diff,
    a, b, k, c, d, missingSlot: findC ? 'c' : 'd',
    questionText: findC ? `${a} : ${b}  =  ___ : ${d}` : `${a} : ${b}  =  ${c} : ___`,
    visual: 'sentence',
    hint1: `Work out the scale factor first: ${b} → ${d} or ${a} → ${c}.`,
    hint2: `Multiply the other term by the same scale factor.`,
    explanation: `${a} : ${b} = ${c} : ${d}  (both terms × ${k}).`,
    options: generateDistractors(findC ? c : d, 1, 150),
    correctAnswer: findC ? c : d,
  };
}

// Q10: Find the original term (reverse of Q2/Q9)
function genQ10(id, diff) {
  const { a, b, k, c, d } = generateRatioNumbers(diff);
  const findA = Math.random() > 0.5;
  return {
    id, type: 'find_original_term', world: 0, difficulty: diff,
    a, b, k, c, d, missingSlot: findA ? 'a' : 'b',
    questionText: findA ? `___ : ${b}  =  ${c} : ${d}` : `${a} : ___  =  ${c} : ${d}`,
    visual: 'sentence',
    hint1: `${c} : ${d} is ${k} times as large as the original ratio.`,
    hint2: findA ? `${c} ÷ ${k} = ?` : `${d} ÷ ${k} = ?`,
    explanation: `${c} ÷ ${k} = ${a} and ${d} ÷ ${k} = ${b}. Original ratio: ${a} : ${b}.`,
    options: generateDistractors(findA ? a : b, 1, 14),
    correctAnswer: findA ? a : b,
  };
}

const DISTRIBUTION = [
  ['ratio_group_total',      genQ1,  [5, 3, 2]],
  ['equivalent_ratio_blank', genQ2,  [4, 4, 2]],
  ['picture_ratio_grouping', genQ3,  [5, 3, 2]],
  ['word_problem',           genQ4,  [3, 4, 3]],
  ['scale_factor_find',      genQ5,  [4, 3, 3]],
  ['true_false',             genQ6,  [5, 3, 2]],
  ['match_ratio_batches',    genQ7,  [4, 4, 2]],
  ['simplify_ratio',         genQ8,  [3, 4, 3]],
  ['larger_scale_ratios',    genQ9,  [3, 4, 3]],
  ['find_original_term',     genQ10, [3, 4, 3]],
];

export function generateSessionQuestions() {
  let all = [];
  for (const [type, genFn, [e, m, h]] of DISTRIBUTION) {
    // Flatten this type's difficulty distribution into one entry per world
    // (e+m+h always equals the world count), then shuffle so difficulty
    // isn't tied to world order.
    const difficulties = shuffleArray([
      ...Array(e).fill(1),
      ...Array(m).fill(2),
      ...Array(h).fill(3),
    ]);
    WORLDS.forEach((world, idx) => {
      const q = genFn(`${type}_w${world.id}`, difficulties[idx] ?? 1, world.id);
      q.world = world.id;
      all.push(q);
    });
  }
  return shuffleArray(all);
}

export const BADGE_TESTS = {
  first_ratio:    (s) => s.totalScore > 0,
  hot_streak:     (s) => s.maxStreak >= 5,
  ratio_star:     (s) => s.simulateDone,
  ratio_master:   (s) => s.totalQuestions > 0 && s.totalScore / s.totalQuestions >= 0.8,
  perfect_ratios: (s) => s.worldResults.some(w => w && w.correct === w.total),
  boss_slayer:    (s) => s.bossWon,
  full_journey:   (s) => s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter(b => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // direct phase/world switching is allowed throughout
}
