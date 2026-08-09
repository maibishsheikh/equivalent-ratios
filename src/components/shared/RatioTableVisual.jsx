import React from 'react';

export default function RatioTableVisual({ labelA = 'Part A', labelB = 'Part B', rows = [] }) {
  return (
    <div
      style={{
        overflowX: 'auto',
        maxWidth: '440px',
        width: '100%',
        margin: '0 auto',
        borderRadius: 'var(--radius-md)',
        border: '1.5px solid rgba(255, 255, 255, 0.15)',
        background: 'rgba(255, 255, 255, 0.05)',
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'center', fontFamily: 'var(--font-display)' }}>
        <thead>
          <tr style={{ background: 'rgba(255, 193, 7, 0.15)', color: 'var(--gold)', fontSize: '0.85rem' }}>
            <th style={{ padding: '8px 12px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>{labelA}</th>
            {rows.map((r, i) => (
              <th key={i} style={{ padding: '8px 12px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff' }}>
                {r.a === '?' ? <span style={{ color: 'var(--gold)', fontWeight: 900 }}>?</span> : r.a}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr style={{ color: '#90caf9', fontSize: '0.85rem' }}>
            <td style={{ padding: '8px 12px', fontWeight: 700, background: 'rgba(33, 150, 243, 0.1)' }}>{labelB}</td>
            {rows.map((r, i) => (
              <td key={i} style={{ padding: '8px 12px', fontWeight: 700 }}>
                {r.b === '?' ? <span style={{ color: 'var(--gold)', fontWeight: 900 }}>?</span> : r.b}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
