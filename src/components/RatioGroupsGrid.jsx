// src/components/RatioGroupsGrid.jsx
// Shows `k` equal "batches", each containing `a` of itemAEmoji and `b` of
// itemBEmoji — visualises how an equivalent ratio is just the base ratio
// unit repeated k times (the ratio equivalent of an equal-groups array).
export default function RatioGroupsGrid({ k, a, b, itemAEmoji = '🔴', itemBEmoji = '🔵', compact = false }) {
  return (
    <div
      className={`ratio-groups-grid${compact ? ' compact' : ''}`}
      role="img"
      aria-label={`${k} equal batches of ${a} ${itemAEmoji} to ${b} ${itemBEmoji}`}
    >
      {Array.from({ length: k }).map((_, i) => (
        <div key={i} className="ratio-batch">
          <div className="ratio-batch-row">
            {Array.from({ length: a }).map((_, j) => <span key={`a${j}`} className="ratio-item">{itemAEmoji}</span>)}
          </div>
          <div className="ratio-batch-row">
            {Array.from({ length: b }).map((_, j) => <span key={`b${j}`} className="ratio-item">{itemBEmoji}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}
