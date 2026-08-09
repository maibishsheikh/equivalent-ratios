import React from 'react';

export default function RatioGroupsGrid({ k = 3, a = 2, b = 3, emojiA = '🔴', emojiB = '🔵' }) {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        justifyContent: 'center',
        padding: '10px',
        background: 'rgba(255, 255, 255, 0.04)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        maxWidth: '480px',
        width: '100%',
        margin: '0 auto',
      }}
    >
      {Array.from({ length: k }).map((_, batchIdx) => (
        <div
          key={batchIdx}
          style={{
            background: 'rgba(30, 30, 80, 0.6)',
            border: '1.5px dashed rgba(255, 193, 7, 0.4)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <div style={{ display: 'flex', gap: '2px', fontSize: '1.1rem' }}>
            {Array.from({ length: a }).map((_, i) => (
              <span key={`a-${i}`}>{emojiA}</span>
            ))}
          </div>
          <span style={{ color: 'var(--gold)', fontWeight: 800 }}>:</span>
          <div style={{ display: 'flex', gap: '2px', fontSize: '1.1rem' }}>
            {Array.from({ length: b }).map((_, i) => (
              <span key={`b-${i}`}>{emojiB}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
