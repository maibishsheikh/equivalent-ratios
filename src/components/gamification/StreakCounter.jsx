import React from 'react';

export default function StreakCounter({ streak = 0 }) {
  if (streak <= 0) return null;

  return (
    <div
      className="streak-pill anim-bounce-in"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: 'linear-gradient(135deg, #ff7043, #ff5722)',
        color: '#fff',
        padding: '4px 12px',
        borderRadius: 'var(--radius-full)',
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: '0.85rem',
        boxShadow: '0 4px 12px rgba(255, 87, 34, 0.4)',
      }}
    >
      <span>🔥</span>
      <span>{streak} Streak!</span>
    </div>
  );
}
