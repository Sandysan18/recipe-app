import { useEffect, useState } from 'react';
import { getCategories, listAreas } from '../api/mealdb';

export default function FilterBar({ onCategoryChange, onAreaChange, activeCategory, activeArea, onClear }) {
  const [categories, setCategories] = useState([]);
  const [areas, setAreas] = useState([]);

  useEffect(() => {
    getCategories().then(res => setCategories(res.data.categories || []));
    listAreas().then(res => setAreas(res.data.meals || []));
  }, []);

  const hasActiveFilter = activeCategory || activeArea;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Category Filter */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Category</span>
        <select
          value={activeCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="text-sm border-2 border-amber-200 rounded-xl px-3 py-2 bg-white text-amber-900 focus:outline-none focus:border-amber-400 cursor-pointer"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.idCategory} value={cat.strCategory}>
              {cat.strCategory}
            </option>
          ))}
        </select>
      </div>

      {/* Area Filter */}
      <div className="flex items-center gap-2">
        <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Cuisine</span>
        <select
          value={activeArea}
          onChange={(e) => onAreaChange(e.target.value)}
          className="text-sm border-2 border-amber-200 rounded-xl px-3 py-2 bg-white text-amber-900 focus:outline-none focus:border-amber-400 cursor-pointer"
        >
          <option value="">All Cuisines</option>
          {areas.map((area) => (
            <option key={area.strArea} value={area.strArea}>
              {area.strArea}
            </option>
          ))}
        </select>
      </div>

      {/* Clear Button */}
      {hasActiveFilter && (
        <button
          onClick={onClear}
          className="text-sm text-amber-600 hover:text-amber-800 underline underline-offset-2 transition-colors"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
