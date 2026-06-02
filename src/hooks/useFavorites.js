import { useState, useCallback } from 'react';

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('savoria_favorites')) || [];
    } catch {
      return [];
    }
  });

  const toggleFavorite = useCallback((meal) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.idMeal === meal.idMeal);
      const updated = exists
        ? prev.filter((f) => f.idMeal !== meal.idMeal)
        : [...prev, { idMeal: meal.idMeal, strMeal: meal.strMeal, strMealThumb: meal.strMealThumb, strCategory: meal.strCategory }];
      localStorage.setItem('savoria_favorites', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const isFavorite = useCallback(
    (id) => favorites.some((f) => f.idMeal === id),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite };
}
