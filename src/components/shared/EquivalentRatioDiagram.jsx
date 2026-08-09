import React from 'react';

export default function EquivalentRatioDiagram({ a, b, c, d, k, missingSlot = 'none', compact = false }) {
  const showMissing = (slot, val) => (missingSlot === slot ? '?' : val);

  return (
    <div
      className="equivalent-ratio-diagram anim-slide-up"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '6px',
        padding: compact ? '8px 14px' : '12px 20px',
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1.5px solid rgba(255, 193, 7, 0.3)',
        borderRadius: 'var(--radius-md)',
        maxWidth: '420px',
        width: '100%',
        margin: '0 auto',
      }}
    >
      {/* Top multiplier arrow / indicator */}
      {k && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '40px', color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 800 }}>
          <span>×{k}</span>
          <span>×{k}</span>
        </div>
      )}

      {/* Main ratio comparison row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: compact ? '1.4rem' : '1.8rem', fontFamily: 'var(--font-display)', fontWeight: 800 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64b5f6' }}>
          <span>{showMissing('a', a)}</span>
          <span style={{ color: 'var(--text-muted)' }}>:</span>
          <span>{showMissing('b', b)}</span>
        </div>

        <span style={{ color: 'var(--gold)', fontSize: '1.6rem' }}>=</span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffb74d' }}>
          <span style={{ color: missingSlot === 'c' ? 'var(--gold)' : '#ffb74d' }}>
            {showMissing('c', c)}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>:</span>
          <span style={{ color: missingSlot === 'd' ? 'var(--gold)' : '#ffb74d' }}>
            {showMissing('d', d)}
          </span>
        </div>
      </div>
    </div>
  );
}
