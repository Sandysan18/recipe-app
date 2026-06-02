# Savoria — Recipe Explorer

A dynamic recipe application built with React + TailwindCSS, powered by [TheMealDB API](https://www.themealdb.com/api.php).

## Features

- 🔍 **Search** recipes by name or keyword
- 🗂️ **Filter** by category and cuisine/area
- 📖 **Recipe Details** with ingredients, step-by-step instructions, and YouTube video
- ❤️ **Favorites** — save recipes to localStorage, persists across sessions
- 🎲 **Random Recipe** — discover something new
- 📱 **Fully Responsive** — works on mobile, tablet, and desktop

## Tech Stack

- **React 18** with React Router DOM v6
- **TailwindCSS** for styling
- **Axios** for API requests
- **TheMealDB API** (free tier, API key: `1`)

## Getting Started

```bash
npm install
npm run dev
```

## Build & Deploy

```bash
npm run build
```

Deploy the `dist/` folder to Netlify. The `public/_redirects` file handles React Router paths.

## Project Structure

```
src/
├── api/mealdb.js          # All API calls
├── hooks/useFavorites.js  # Favorites state + localStorage
├── components/
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   ├── FilterBar.jsx
│   ├── RecipeCard.jsx
│   └── SkeletonCard.jsx
├── pages/
│   ├── Home.jsx
│   ├── RecipeDetail.jsx
│   └── Favorites.jsx
└── App.jsx
```
