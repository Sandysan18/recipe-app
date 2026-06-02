import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';

export default function Favorites({ favorites, toggleFavorite }) {
  const isFavorite = (id) => favorites.some((f) => f.idMeal === id);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-10 fade-up">
        <h1 className="font-display text-4xl font-bold text-amber-900 mb-2">
          ❤️ Your Favorites
        </h1>
        <p className="text-amber-600">
          {favorites.length > 0
            ? `You have ${favorites.length} saved recipe${favorites.length !== 1 ? 's' : ''}`
            : 'No favorites yet — start exploring!'}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-7xl mb-6">🍽️</p>
          <p className="font-display text-2xl text-amber-800 mb-3">Nothing saved yet</p>
          <p className="text-amber-600 mb-8 max-w-sm mx-auto">
            Browse recipes and tap the heart button to save your favorites here.
          </p>
          <Link
            to="/"
            className="inline-block px-8 py-3 bg-amber-500 text-white rounded-xl font-semibold hover:bg-amber-600 transition-colors"
          >
            Explore Recipes
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favorites.map((meal, i) => (
              <RecipeCard
                key={meal.idMeal}
                meal={meal}
                toggleFavorite={toggleFavorite}
                isFavorite={isFavorite}
                index={i}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/" className="text-amber-500 hover:text-amber-700 font-medium underline underline-offset-2 transition-colors">
              ← Discover more recipes
            </Link>
          </div>
        </>
      )}
    </main>
  );
}
