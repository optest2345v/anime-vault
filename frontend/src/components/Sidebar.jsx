import { useData } from '../context/DataContext';
import { Film, Tv, Palette, Menu, X } from 'lucide-react';
import { useState } from 'react';

const categories = [
  { id: 'anime', label: 'Anime', icon: Tv },
  { id: 'movies', label: 'Movies', icon: Film },
  { id: 'animation', label: 'Animation', icon: Palette }
];

export const Sidebar = () => {
  const { currentCategory, setCurrentCategory, setCurrentSubTab } = useData();
  const [isOpen, setIsOpen] = useState(false);

  const handleCategoryChange = (categoryId) => {
    setCurrentCategory(categoryId);
    
    // Set default sub-tab for each category
    const defaultSubTabs = {
      anime: 'animeMovies',
      movies: 'movies',
      animation: 'animatedMovies'
    };
    setCurrentSubTab(defaultSubTabs[categoryId]);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        data-testid="mobile-menu-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg hover:shadow-xl transition-all"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        data-testid="sidebar"
        className={`
          fixed lg:static inset-y-0 left-0 z-40
          w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900
          border-r border-slate-700/50 backdrop-blur-xl
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="h-full flex flex-col p-6">
          <div className="mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              TrackerX
            </h1>
            <p className="text-slate-400 text-sm mt-1">Your watchlist manager</p>
          </div>

          <nav className="flex-1 space-y-2">
            {categories.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                data-testid={`category-${id}`}
                onClick={() => handleCategoryChange(id)}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-xl
                  transition-all duration-200 group
                  ${currentCategory === id
                    ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                  }
                `}
              >
                <Icon size={20} className={`transition-transform ${currentCategory === id ? 'scale-110' : 'group-hover:scale-105'}`} />
                <span className="font-medium">{label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-700/50">
            <div className="text-xs text-slate-500 text-center">
              Phase 1: LocalStorage
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
