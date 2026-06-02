import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RecipeDetail from './pages/RecipeDetail';
import Favorites from './pages/Favorites';
import { useFavorites } from './hooks/useFavorites';

export default function App() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <BrowserRouter>
      <div className="min-h-screen" style={{ background: '#fefdf8' }}>
        <Navbar favCount={favorites.length} />
        <Routes>
          <Route path="/" element={<Home toggleFavorite={toggleFavorite} isFavorite={isFavorite} />} />
          <Route path="/recipe/:id" element={<RecipeDetail toggleFavorite={toggleFavorite} isFavorite={isFavorite} />} />
          <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite} />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
