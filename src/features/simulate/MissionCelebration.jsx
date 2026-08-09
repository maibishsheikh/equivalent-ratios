// src/features/simulate/MissionCelebration.jsx
// Lightweight confetti burst + message, reused for "mission complete"
// pop-ups and the final school fair success screen. No external
// confetti library — a handful of animated emoji pieces is enough for
// this scale and keeps the bundle dependency-free.
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const PIECES = ['🎉', '⭐', '🥳', '✨', '🎊'];

function ConfettiBurst({ count = 16 }) {
  const pieces = useMemo(() => (
    Array.from({ length: count }).map((_, i) => ({
      id: i,
      emoji: PIECES[i % PIECES.length],
      left: 4 + Math.random() * 92,
      delay: Math.random() * 0.35,
      duration: 1.1 + Math.random() * 0.7,
      size: 0.9 + Math.random() * 0.9,
      drift: (Math.random() - 0.5) * 60,
    }))
  ), [count]);

  return (
    <div className="confetti-burst" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="confetti-piece"
          style={{ left: `${p.left}%`, fontSize: `${p.size}rem` }}
          initial={{ y: -20, x: 0, opacity: 0, rotate: 0 }}
          animate={{ y: 260, x: p.drift, opacity: [0, 1, 1, 0], rotate: 360 }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
        >
          {p.emoji}
        </motion.span>
      ))}
    </div>
  );
}

/**
 * props:
 *  - title: headline text (e.g. "Fantastic!")
 *  - message: supporting line
 *  - emoji: big display emoji (default 🎉)
 *  - children: optional extra content (e.g. star recap) rendered below message
 */
export default function MissionCelebration({ title, message, emoji = '🎉', children }) {
  return (
    <motion.div
      className="mission-celebration"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <ConfettiBurst />
      <div className="mission-celebration-emoji">{emoji}</div>
      <h3 className="mission-celebration-title">{title}</h3>
      {message && <p className="mission-celebration-message">{message}</p>}
      {children}
    </motion.div>
  );
}
