import React, { useState } from 'react';
import styles from './StarRating.module.css';

/**
 * StarRating — reusable component
 * Props:
 *   rating      {number}   — current rating value (0–5)
 *   max         {number}   — max stars (default 5)
 *   interactive {boolean}  — allow clicking to set rating
 *   size        {string}   — 'sm' | 'md' | 'lg'
 *   onChange    {function} — called with new rating when interactive
 */
export default function StarRating({
  rating = 0,
  max = 5,
  interactive = false,
  size = 'md',
  onChange,
}) {
  const [hovered, setHovered] = useState(0);

  const display = interactive ? (hovered || rating) : rating;

  return (
    <div
      className={`${styles.stars} ${styles[size]} ${interactive ? styles.interactive : ''}`}
      onMouseLeave={() => interactive && setHovered(0)}
    >
      {Array.from({ length: max }, (_, i) => {
        const value = i + 1;
        const filled = value <= display;
        const half   = !filled && value - 0.5 <= display;

        return (
          <span
            key={i}
            className={`${styles.star} ${filled ? styles.filled : half ? styles.half : styles.empty}`}
            onMouseEnter={() => interactive && setHovered(value)}
            onClick={() => interactive && onChange && onChange(value)}
            title={interactive ? `${value} étoile${value > 1 ? 's' : ''}` : undefined}
          >
            ★
          </span>
        );
      })}
    </div>
  );
}
