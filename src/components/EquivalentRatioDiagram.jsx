// src/components/EquivalentRatioDiagram.jsx
// Topic-adapted equivalent of the reference EqualGroupsDiagram.jsx.
// Same static-circle "fact family" visual language, rearranged as two
// ratio rows (original a:b, equivalent c:d) linked by a ×k scale badge.

export default function EquivalentRatioDiagram({
  a, b, c, d, k, missing = 'none', animated = false,
  topLabel = 'Original Ratio', bottomLabel = 'Equivalent Ratio',
}) {
  const isMissing = (slot) => missing === slot;
  const display = (val, slot) => isMissing(slot) ? '?' : val;
  const fillFor = (slot, base) => isMissing(slot) ? '#FFF9C4' : base;
  const strokeFor = (slot, base) => isMissing(slot) ? '#FFB300' : base;
  const dashFor = (slot) => isMissing(slot) ? '6 4' : 'none';

  return (
    <svg
      viewBox="0 0 320 230"
      width="320"
      height="230"
      className={`equivalent-ratio-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Equivalent ratio diagram: ${a} to ${b} equals ${c} to ${d}, scale factor ${k}`}
    >
      {/* Labels */}
      <text x="160" y="16" textAnchor="middle" className="diagram-row-label">{topLabel}</text>
      <text x="160" y="214" textAnchor="middle" className="diagram-row-label">{bottomLabel}</text>

      {/* Connector line between rows */}
      <line x1="160" y1="55" x2="160" y2="165" stroke="#9B8AC4" strokeWidth="3" strokeDasharray="4 5" />

      {/* Row 1 — original ratio a : b */}
      <circle cx="85" cy="40" r="34" fill={fillFor('a', '#4A90D9')} stroke={strokeFor('a', '#2E5C8A')}
        strokeWidth="3" strokeDasharray={dashFor('a')} />
      <text x="85" y="47" textAnchor="middle" className="diagram-num">{display(a, 'a')}</text>

      <text x="160" y="47" textAnchor="middle" className="diagram-colon">:</text>

      <circle cx="235" cy="40" r="34" fill={fillFor('b', '#FF8A50')} stroke={strokeFor('b', '#E65C00')}
        strokeWidth="3" strokeDasharray={dashFor('b')} />
      <text x="235" y="47" textAnchor="middle" className="diagram-num">{display(b, 'b')}</text>

      {/* Scale factor badge */}
      <circle cx="160" cy="110" r="26" fill={fillFor('k', '#9B8AC4')} stroke={strokeFor('k', '#5C4A91')}
        strokeWidth="3" strokeDasharray={dashFor('k')} />
      <text x="160" y="116" textAnchor="middle" className="diagram-scale">×{display(k, 'k')}</text>

      {/* Row 2 — equivalent ratio c : d */}
      <circle cx="85" cy="180" r="34" fill={fillFor('c', '#4A90D9')} stroke={strokeFor('c', '#2E5C8A')}
        strokeWidth="3" strokeDasharray={dashFor('c')} />
      <text x="85" y="187" textAnchor="middle" className="diagram-num">{display(c, 'c')}</text>

      <text x="160" y="187" textAnchor="middle" className="diagram-colon">:</text>

      <circle cx="235" cy="180" r="34" fill={fillFor('d', '#FF8A50')} stroke={strokeFor('d', '#E65C00')}
        strokeWidth="3" strokeDasharray={dashFor('d')} />
      <text x="235" y="187" textAnchor="middle" className="diagram-num">{display(d, 'd')}</text>
    </svg>
  );
}
