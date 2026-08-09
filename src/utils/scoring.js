// src/utils/scoring.js

export function calcXP(attempts = 1, hintsUsed = 0, streak = 0) {
  let base = 10;
  if (attempts === 1) base = 15;
  else if (attempts === 2) base = 8;
  else base = 5;

  const hintPenalty = hintsUsed * 2;
  const streakBonus = streak >= 5 ? 5 : streak >= 3 ? 2 : 0;

  return Math.max(2, base - hintPenalty + streakBonus);
}

export function calcStars(correctCount = 0) {
  if (correctCount >= 9) return 3;
  if (correctCount >= 7) return 2;
  if (correctCount >= 5) return 1;
  return 0;
}
