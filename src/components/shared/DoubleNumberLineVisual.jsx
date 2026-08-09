import React from 'react';

export default function DoubleNumberLineVisual({ labelA = 'Peanuts (cups)', labelB = 'Raisins (cups)', ticks = [] }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        maxWidth: '460px',
        width: '100%',
        margin: '0 auto',
        padding: '12px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        fontFamily: 'var(--font-display)',
      }}
    >
      {/* Top Line */}
      <div>
        <div style={{ fontSize: '0.75rem', color: '#ffb74d', marginBottom: '4px', fontWeight: 700 }}>{labelA}</div>
        <div style={{ position: 'relative', height: '24px', display: 'flex', alignItems: 'center' }}>
          <div style={{ position: 'absolute', width: '100%', height: '3px', background: '#ffb74d', borderRadius: '2px' }} />
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            {ticks.map((t, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: '2px', height: '10px', background: '#fff' }} />
                <span style={{ fontSize: '0.8rem', color: t.a === '?' ? 'var(--gold)' : '#fff', fontWeight: 800 }}>{t.a}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div>
        <div style={{ fontSize: '0.75rem', color: '#64b5f6', marginBottom: '4px', fontWeight: 700 }}>{labelB}</div>
        <div style={{ position: 'relative', height: '24px', display: 'flex', alignItems: 'center' }}>
          <div style={{ position: 'absolute', width: '100%', height: '3px', background: '#64b5f6', borderRadius: '2px' }} />
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', width: '100%' }}>
            {ticks.map((t, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ width: '2px', height: '10px', background: '#fff' }} />
                <span style={{ fontSize: '0.8rem', color: t.b === '?' ? 'var(--gold)' : '#fff', fontWeight: 800 }}>{t.b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
