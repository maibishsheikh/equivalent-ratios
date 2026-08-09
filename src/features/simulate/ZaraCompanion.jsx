// src/features/simulate/ZaraCompanion.jsx
// Persistent companion character for the Simulate phase. Stays visible
// across every mission and reacts to the student's actions with a short
// speech bubble, matching the "keep Zara visible throughout" requirement.
import React from 'react';
import { motion } from 'framer-motion';
import { CHARACTERS } from '../../config/characters.config.js';

const MOOD_ANIMATION = {
  idle:      { scale: [1, 1.04, 1], rotate: [0, -2, 2, 0] },
  correct:   { scale: [1, 1.25, 1], rotate: [0, -8, 8, 0] },
  wrong:     { scale: [1, 0.95, 1], rotate: [0, 3, -3, 0] },
  celebrate: { scale: [1, 1.3, 1.1, 1.3, 1], rotate: [0, -10, 10, -6, 0] },
};

export default function ZaraCompanion({ line, mood = 'idle' }) {
  const zara = CHARACTERS.zara;
  const anim = MOOD_ANIMATION[mood] || MOOD_ANIMATION.idle;

  return (
    <div className="zara-companion">
      <motion.div
        className="zara-companion-avatar"
        animate={anim}
        transition={{ duration: mood === 'idle' ? 2.6 : 0.6, repeat: mood === 'idle' ? Infinity : 0, repeatDelay: 1.2 }}
        style={{ borderColor: `${zara.colour}66`, background: `${zara.colour}22` }}
        role="img"
        aria-label={zara.name}
      >
        {zara.emoji}
      </motion.div>
      <motion.div
        key={line}
        className="zara-companion-bubble"
        initial={{ opacity: 0, y: 6, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.22 }}
      >
        {line}
      </motion.div>
    </div>
  );
}
