import React, { useState } from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  itemId: string;
  average: number;
  count: number;
  onRate: (itemId: string, rating: number) => void;
}

export function StarRating({ itemId, average, count, onRate }: StarRatingProps) {
  const [hovered, setHovered] = useState(0);

  const displayRating = hovered > 0 ? hovered : average;

  return (
    <div className="flex items-center gap-1.5 mt-1 mb-2">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map(star => {
          const filled = star <= Math.round(displayRating);
          return (
            <button
              key={star}
              type="button"
              onClick={() => onRate(itemId, star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
              aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
            >
              <Star
                className={`w-3.5 h-3.5 transition-colors ${
                  filled
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'fill-transparent text-gray-300'
                }`}
              />
            </button>
          );
        })}
      </div>
      <span className="text-xs text-gray-500 font-semibold">
        {count > 0 ? (
          <>
            <span className="text-yellow-500 font-bold">{average.toFixed(1)}</span>
            <span className="text-gray-400"> ({count})</span>
          </>
        ) : (
          <span className="text-gray-400">Rate this</span>
        )}
      </span>
    </div>
  );
}
