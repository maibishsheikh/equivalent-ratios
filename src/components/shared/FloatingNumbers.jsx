import React from 'react';
import './FloatingNumbers.css';

const SYMBOLS = ['2:3', '4:6', '6:9', '×2', '×3', ':', '⚖️', '🥣', '🥜', '🍇', '÷2', '1:2', '3:5', '⭐', '✨'];

export default function FloatingNumbers() {
  return (
    <div className="floating-symbols-container" aria-hidden="true">
      {SYMBOLS.map((sym, i) => (
        <span
          key={i}
          className="floating-symbol"
          style={{
            left: `${(i * 6.5 + 2) % 96}%`,
            animationDuration: `${14 + (i % 6) * 3}s`,
            animationDelay: `${(i * 1.3) % 8}s`,
            fontSize: `${0.9 + (i % 4) * 0.35}rem`,
          }}
        >
          {sym}
        </span>
      ))}
    </div>
  );
}
