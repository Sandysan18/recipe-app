import { useState, useEffect, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import RecipeCard from '../components/RecipeCard';
import SkeletonCard from '../components/SkeletonCard';
import {
  searchMeals,
  filterByCategory,
  filterByArea,
  getMealById,
  getRandomMeal,
  searchByFirstLetter,
} from '../api/mealdb';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

async function fetchDefaultMeals() {
  // Fetch from multiple letters to get a nice varied set of 20 meals
  const letters = ['a', 'b', 'c', 'd', 'e'];
  const results = await Promise.all(letters.map(l => searchByFirstLetter(l)));
  const all = results.flatMap(r => r.data.meals || []);
  // shuffle and take 20
  return all.sort(() => Math.random() - 0.5).slice(0, 20);
}

export default function Home({ toggleFavorite, isFavorite }) {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');
  const [activeArea, setActiveArea] = useState('');
  const [noResults, setNoResults] = useState(false);
  const [randomLoading, setRandomLoading] = useState(false);

  // Load default meals on mount
  useEffect(() => {
    loadDefaults();
  }, []);

  const loadDefaults = async () => {
    setLoading(true);
    setNoResults(false);
    try {
      const meals = await fetchDefaultMeals();
      setMeals(meals);
    } catch {
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = useCallback(async (query) => {
    setSearchQuery(query);
    setActiveCategory('');
    setActiveArea('');
    if (!query) {
      loadDefaults();
      return;
    }
    setLoading(true);
    setNoResults(false);
    try {
      const res = await searchMeals(query);
      const found = res.data.meals || [];
      setMeals(found);
      setNoResults(found.length === 0);
    } catch {
      setMeals([]);
      setNoResults(true);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCategoryChange = useCallback(async (cat) => {
    setActiveCategory(cat);
    setSearchQuery('');
    if (!cat) {
      if (!activeArea) { loadDefaults(); return; }
      handleAreaChange(activeArea);
      return;
    }
    setLoading(true);
    setNoResults(false);
    try {
      const res = await filterByCategory(cat);
      const found = res.data.meals || [];
      // Enrich with full details if small result set, else show as-is
      setMeals(found.slice(0, 40));
      setNoResults(found.length === 0);
    } catch {
      setMeals([]);
      setNoResults(true);
    } finally {
      setLoading(false);
    }
  }, [activeArea]);

  const handleAreaChange = useCallback(async (area) => {
    setActiveArea(area);
    setSearchQuery('');
    if (!area) {
      if (!activeCategory) { loadDefaults(); return; }
      handleCategoryChange(activeCategory);
      return;
    }
    setLoading(true);
    setNoResults(false);
    try {
      const res = await filterByArea(area);
      const found = res.data.meals || [];
      setMeals(found.slice(0, 40));
      setNoResults(found.length === 0);
    } catch {
      setMeals([]);
      setNoResults(true);
    } finally {
      setLoading(false);
    }
  }, [activeCategory]);

  const handleClear = () => {
    setActiveCategory('');
    setActiveArea('');
    setSearchQuery('');
    loadDefaults();
  };

  const handleRandom = async () => {
    setRandomLoading(true);
    try {
      const res = await getRandomMeal();
      const meal = res.data.meals?.[0];
      if (meal) {
        window.location.href = `/recipe/${meal.idMeal}`;
      }
    } finally {
      setRandomLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero */}
      <div className="text-center mb-12 fade-up">
        <p className="text-amber-500 text-sm font-semibold uppercase tracking-widest mb-3">
          Discover & Cook
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-bold text-amber-900 leading-tight mb-4">
          Explore the World's
          <br />
          <em className="text-amber-500 not-italic">Finest Recipes</em>
        </h1>
        <p className="text-amber-700/70 text-lg max-w-xl mx-auto mb-8">
          Browse thousands of hand-picked recipes from every cuisine. Search, filter, and save your favorites.
        </p>

        {/* Search */}
        <SearchBar onSearch={handleSearch} loading={loading} />

        {/* Random button */}
        <button
          onClick={handleRandom}
          disabled={randomLoading}
          className="mt-4 text-sm text-amber-500 hover:text-amber-700 font-medium underline underline-offset-2 transition-colors disabled:opacity-50"
        >
          {randomLoading ? 'Loading...' : '🎲 Surprise me with a random recipe'}
        </button>
      </div>

      {/* Filter Bar */}
      <div className="mb-8 p-4 bg-amber-50 rounded-2xl border border-amber-100">
        <FilterBar
          onCategoryChange={handleCategoryChange}
          onAreaChange={handleAreaChange}
          activeCategory={activeCategory}
          activeArea={activeArea}
          onClear={handleClear}
        />
      </div>

      {/* Results Label */}
      {(searchQuery || activeCategory || activeArea) && !loading && (
        <div className="mb-4 text-sm text-amber-600">
          {noResults
            ? 'No recipes found. Try a different search or filter.'
            : `Showing ${meals.length} result${meals.length !== 1 ? 's' : ''}${searchQuery ? ` for "${searchQuery}"` : ''}${activeCategory ? ` in ${activeCategory}` : ''}${activeArea ? ` from ${activeArea}` : ''}`
          }
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : noResults ? (
        <div className="text-center py-20">
          <p className="text-6xl mb-4">🍽️</p>
          <p className="font-display text-2xl text-amber-800 mb-2">No recipes found</p>
          <p className="text-amber-600 mb-6">Try a different search term or clear your filters</p>
          <button onClick={handleClear} className="px-6 py-2.5 bg-amber-500 text-white rounded-xl font-medium hover:bg-amber-600 transition-colors">
            Browse All Recipes
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {meals.map((meal, i) => (
            <RecipeCard
              key={meal.idMeal}
              meal={meal}
              toggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
              index={i}
            />
          ))}
        </div>
      )}
    </main>
  );
}
