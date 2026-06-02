import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ favCount }) {
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 border-b border-amber-100" style={{ background: 'rgba(254,253,248,0.92)', backdropFilter: 'blur(12px)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🍽️</span>
            <span className="font-display text-2xl font-bold text-amber-900 group-hover:text-spice-500 transition-colors">
              Savoria
            </span>
          </Link>

          {/* Nav Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                location.pathname === '/'
                  ? 'text-amber-700 border-b-2 border-amber-500 pb-0.5'
                  : 'text-amber-900/60 hover:text-amber-800'
              }`}
            >
              Recipes
            </Link>
            <Link
              to="/favorites"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors px-3 py-1.5 rounded-full ${
                location.pathname === '/favorites'
                  ? 'bg-amber-500 text-white'
                  : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
              }`}
            >
              <span>❤️</span>
              <span>Favorites</span>
              {favCount > 0 && (
                <span className={`text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center ${
                  location.pathname === '/favorites' ? 'bg-white text-amber-600' : 'bg-amber-500 text-white'
                }`}>
                  {favCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
