import { useState, useCallback } from 'react';

const RATINGS_KEY = 'quickbite_ratings';

interface RatingsStore {
  [itemId: string]: number[];
}

function loadRatings(): RatingsStore {
  try {
    const stored = localStorage.getItem(RATINGS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function saveRatings(ratings: RatingsStore): void {
  localStorage.setItem(RATINGS_KEY, JSON.stringify(ratings));
}

export function useRatings() {
  const [ratingsStore, setRatingsStore] = useState<RatingsStore>(loadRatings);

  const submitRating = useCallback((itemId: string, rating: number) => {
    setRatingsStore(prev => {
      const existing = prev[itemId] ?? [];
      const updated = { ...prev, [itemId]: [...existing, rating] };
      saveRatings(updated);
      return updated;
    });
  }, []);

  const getRatingData = useCallback((itemId: string): { average: number; count: number } => {
    const ratings = ratingsStore[itemId] ?? [];
    if (ratings.length === 0) return { average: 0, count: 0 };
    const average = ratings.reduce((sum, r) => sum + r, 0) / ratings.length;
    return { average: Math.round(average * 10) / 10, count: ratings.length };
  }, [ratingsStore]);

  return { submitRating, getRatingData };
}
