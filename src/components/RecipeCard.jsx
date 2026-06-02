import { Link } from 'react-router-dom';

export default function RecipeCard({ meal, toggleFavorite, isFavorite, index = 0 }) {
  const fav = isFavorite(meal.idMeal);

  return (
    <div
      className="recipe-card bg-white rounded-2xl overflow-hidden border border-amber-100 group cursor-pointer fade-up"
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
    >
      <Link to={`/recipe/${meal.idMeal}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/3]">
          <img
            src={`${meal.strMealThumb}/medium`}
            alt={meal.strMeal}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={(e) => { e.target.src = meal.strMealThumb; }}
          />
          {/* Category badge */}
          {meal.strCategory && (
            <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-amber-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-amber-100">
              {meal.strCategory}
            </span>
          )}
          {/* Area badge */}
          {meal.strArea && (
            <span className="absolute top-3 right-12 bg-amber-500/90 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
              {meal.strArea}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="font-display font-semibold text-amber-900 text-lg leading-tight line-clamp-2 group-hover:text-amber-600 transition-colors">
            {meal.strMeal}
          </h3>
        </div>
      </Link>

      {/* Favorite Button */}
      <div className="px-4 pb-4 flex items-center justify-between">
        <Link
          to={`/recipe/${meal.idMeal}`}
          className="text-xs text-amber-500 font-semibold hover:text-amber-700 transition-colors"
        >
          View Recipe →
        </Link>
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite(meal);
          }}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90 ${
            fav
              ? 'bg-red-50 text-red-400 hover:bg-red-100'
              : 'bg-amber-50 text-amber-300 hover:text-red-400 hover:bg-red-50'
          }`}
          title={fav ? 'Remove from favorites' : 'Add to favorites'}
        >
          {fav ? '❤️' : '🤍'}
        </button>
      </div>
    </div>
  );
}
