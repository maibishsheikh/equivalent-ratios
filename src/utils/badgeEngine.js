// src/utils/badgeEngine.js

export const BADGES = [
  { id: 'first_ratio',       icon: '🥣', label: 'First Batch!',        description: 'Completed your first ratio simulation!' },
  { id: 'ratio_builder',     icon: '🧱', label: 'Batch Builder',       description: 'Built all recipe batches in Station A!' },
  { id: 'scale_master',      icon: '🎚️', label: 'Scale Master',        description: 'Mastered the Ratio Scale Machine in Station B!' },
  { id: 'double_liner',      icon: '📏', label: 'Number Line Pro',     description: 'Explored double number lines in Station C!' },
  { id: 'ratio_detective',   icon: '🔍', label: 'Ratio Detective',     description: 'Spotted all faulty ratios in Station D!' },
  { id: 'hot_streak',        icon: '🔥', label: 'Streak Star',         description: 'Answered 5 questions correctly in a row!' },
  { id: 'district_champion', icon: '🏆', label: 'District Champion',   description: 'Scored 3 stars in any district!' },
  { id: 'grand_master',      icon: '👑', label: 'Grand Ratio Master',  description: 'Completed all 100 questions!' },
];

export function checkBadges(state) {
  const unlocked = [];

  if (state.simStationsComplete?.[0]) unlocked.push('ratio_builder');
  if (state.simStationsComplete?.[1]) unlocked.push('scale_master');
  if (state.simStationsComplete?.[2]) unlocked.push('double_liner');
  if (state.simStationsComplete?.[3]) unlocked.push('ratio_detective');
  if (state.simStationsComplete?.some(Boolean)) unlocked.push('first_ratio');

  if (state.maxStreak >= 5) unlocked.push('hot_streak');

  if (state.districtScores?.some(sc => sc !== null && sc >= 9)) {
    unlocked.push('district_champion');
  }

  if (state.currentQuestion >= 100) {
    unlocked.push('grand_master');
  }

  return unlocked;
}
