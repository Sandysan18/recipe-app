import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getMealById } from '../api/mealdb';

function getIngredients(meal) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push({ name: ing.trim(), measure: measure?.trim() || '' });
    }
  }
  return ingredients;
}

function getYoutubeId(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|youtu\.be\/)([^&\n?#]+)/);
  return match ? match[1] : null;
}

export default function RecipeDetail({ toggleFavorite, isFavorite }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState('ingredients');

  useEffect(() => {
    setLoading(true);
    getMealById(id)
      .then((res) => {
        const found = res.data.meals?.[0];
        if (found) setMeal(found);
        else setError(true);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="skeleton h-96 w-full rounded-3xl mb-8" />
      <div className="skeleton h-10 w-2/3 rounded-xl mb-4" />
      <div className="skeleton h-4 w-1/3 rounded-xl mb-8" />
      <div className="grid grid-cols-2 gap-4">
        {Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton h-10 rounded-xl" />)}
      </div>
    </div>
  );

  if (error || !meal) return (
    <div className="text-center py-20">
      <p className="text-5xl mb-4">😕</p>
      <p className="font-display text-2xl text-amber-800 mb-4">Recipe not found</p>
      <button onClick={() => navigate('/')} className="px-6 py-2.5 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600">
        Go Back Home
      </button>
    </div>
  );

  const ingredients = getIngredients(meal);
  const youtubeId = getYoutubeId(meal.strYoutube);
  const fav = isFavorite(meal.idMeal);

  const instructions = meal.strInstructions
    ? meal.strInstructions.split(/\r?\n/).filter(l => l.trim()).map((step, i) => ({ i, text: step.trim() }))
    : [];

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-amber-600 hover:text-amber-800 font-medium mb-6 group transition-colors"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span>
        Back to Recipes
      </button>

      {/* Header Card */}
      <div className="bg-white rounded-3xl overflow-hidden border border-amber-100 shadow-sm mb-8 fade-up">
        <div className="md:flex">
          {/* Image */}
          <div className="md:w-2/5 relative">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-72 md:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent md:hidden" />
          </div>

          {/* Info */}
          <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                {meal.strCategory && (
                  <span className="bg-amber-100 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full">
                    📂 {meal.strCategory}
                  </span>
                )}
                {meal.strArea && (
                  <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full">
                    🌍 {meal.strArea}
                  </span>
                )}
                {meal.strTags && meal.strTags.split(',').filter(Boolean).map(tag => (
                  <span key={tag} className="bg-lime-100 text-lime-700 text-xs font-semibold px-3 py-1 rounded-full">
                    #{tag.trim()}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-3xl md:text-4xl font-bold text-amber-900 leading-tight mb-4">
                {meal.strMeal}
              </h1>

              <div className="flex items-center gap-2 text-amber-600 text-sm mb-6">
                <span>🥘</span>
                <span>{ingredients.length} ingredients</span>
                <span className="text-amber-200">•</span>
                <span>📋</span>
                <span>{instructions.length} steps</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => toggleFavorite(meal)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all active:scale-95 ${
                  fav
                    ? 'bg-red-50 text-red-500 border-2 border-red-200 hover:bg-red-100'
                    : 'bg-amber-50 text-amber-600 border-2 border-amber-200 hover:bg-amber-100'
                }`}
              >
                <span>{fav ? '❤️' : '🤍'}</span>
                <span>{fav ? 'Saved' : 'Save Recipe'}</span>
              </button>

              {meal.strSource && (
                <a
                  href={meal.strSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-amber-500 text-white hover:bg-amber-600 transition-colors"
                >
                  <span>🔗</span> Source
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-amber-50 p-1 rounded-2xl w-fit">
        {['ingredients', 'instructions', youtubeId && 'video'].filter(Boolean).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all ${
              activeTab === tab
                ? 'bg-white text-amber-700 shadow-sm'
                : 'text-amber-500 hover:text-amber-700'
            }`}
          >
            {tab === 'ingredients' ? '🥕 Ingredients' : tab === 'instructions' ? '📋 Instructions' : '▶️ Video'}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'ingredients' && (
        <div className="fade-up">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ingredients.map(({ name, measure }, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-white rounded-xl border border-amber-100 hover:border-amber-300 transition-colors"
              >
                <img
                  src={`https://www.themealdb.com/images/ingredients/${name.replace(/ /g, '_')}-small.png`}
                  alt={name}
                  className="w-10 h-10 object-contain rounded-lg bg-amber-50 p-1"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-amber-900 font-medium text-sm truncate">{name}</p>
                  {measure && <p className="text-amber-500 text-xs">{measure}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'instructions' && (
        <div className="fade-up space-y-4">
          {instructions.map(({ i, text }) => (
            <div key={i} className="flex gap-4 bg-white p-4 rounded-xl border border-amber-100">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <p className="text-amber-900/80 leading-relaxed text-sm">{text}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'video' && youtubeId && (
        <div className="fade-up">
          <div className="aspect-video rounded-2xl overflow-hidden shadow-lg">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${youtubeId}`}
              title={`${meal.strMeal} recipe video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </main>
  );
}
