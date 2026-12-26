import React from 'react';
import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5, size = 14, count }) {
  const rounded = Math.round(rating);
  return (
    <span className="stars-row" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={size}
          fill={n <= rounded ? '#FF4D00' : 'transparent'}
          stroke={n <= rounded ? '#FF4D00' : '#52525B'}
          strokeWidth={1.8}
        />
      ))}
      {count !== undefined && (
        <span
          className="font-mono text-muted"
          style={{ fontSize: '0.74rem', marginLeft: '5px' }}
        >
          ({count})
        </span>
      )}
    </span>
  );
}
