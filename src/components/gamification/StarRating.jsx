import React from 'react';

export default function StarRating({ stars = 0, max = 3, size = 'md' }) {
  const sizeMap = {
    sm: '0.95rem',
    md: '1.25rem',
    lg: '1.8rem',
  };

  return (
    <div className="star-rating" style={{ display: 'inline-flex', gap: '3px', fontSize: sizeMap[size] || sizeMap.md }} aria-label={`${stars} of ${max} stars`}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} style={{ opacity: i < stars ? 1 : 0.25, filter: i < stars ? 'drop-shadow(0 0 4px #ffc107)' : 'none', transition: 'all 0.2s ease' }}>
          ⭐
        </span>
      ))}
    </div>
  );
}
