import { useState, useMemo } from 'react';
import { useCloset } from '../hooks/useCloset';
import type { Category, Color, Season, Occasion } from '../types';
import { ItemCard } from '../components/ItemCard';
import { FloatingActionButton } from '../components/FloatingActionButton';
import { Search, Filter } from 'lucide-react';

const CATEGORIES: Category[] = ['tops', 'bottoms', 'shoes', 'dresses', 'outerwear', 'accessories'];
const COLORS: Color[] = ['black', 'white', 'gray', 'beige', 'brown', 'red', 'pink', 'orange', 'yellow', 'green', 'blue', 'purple', 'navy', 'other'];
const SEASONS: Season[] = ['spring', 'summer', 'fall', 'winter'];
const OCCASIONS: Occasion[] = ['casual', 'work', 'formal', 'sport'];

export const Closet = () => {
  const { items } = useCloset();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<{
    category?: Category;
    colors: Color[];
    seasons: Season[];
    occasions: Occasion[];
  }>({
    colors: [],
    seasons: [],
    occasions: [],
  });

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Search filter
      if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Category filter
      if (filters.category && item.category !== filters.category) {
        return false;
      }

      // Color filter
      if (filters.colors.length > 0 && !filters.colors.some(color => item.colors.includes(color))) {
        return false;
      }

      // Season filter
      if (filters.seasons.length > 0 && !filters.seasons.some(season => item.seasons.includes(season))) {
        return false;
      }

      // Occasion filter
      if (filters.occasions.length > 0 && !filters.occasions.some(occasion => item.occasions.includes(occasion))) {
        return false;
      }

      return true;
    });
  }, [items, searchQuery, filters]);

  const toggleFilter = <T,>(key: keyof typeof filters, value: T) => {
    if (key === 'category') {
      setFilters({ ...filters, category: filters.category === value ? undefined : value as Category });
    } else {
      const array = filters[key] as T[];
      setFilters({
        ...filters,
        [key]: array.includes(value)
          ? array.filter(item => item !== value)
          : [...array, value],
      });
    }
  };

  const clearFilters = () => {
    setFilters({
      colors: [],
      seasons: [],
      occasions: [],
    });
    setSearchQuery('');
  };

  const activeFiltersCount = [
    filters.category,
    ...filters.colors,
    ...filters.seasons,
    ...filters.occasions,
  ].filter(Boolean).length;

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          My Closet
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}
        </p>
      </div>

      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-4 py-2 border rounded-lg transition-colors flex items-center gap-2 ${
            activeFiltersCount > 0
              ? 'bg-blue-600 text-white border-blue-600'
              : 'border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          }`}
        >
          <Filter className="w-5 h-5" />
          {activeFiltersCount > 0 && (
            <span className="bg-white text-blue-600 rounded-full w-5 h-5 flex items-center justify-center text-xs font-semibold">
              {activeFiltersCount}
            </span>
          )}
        </button>
      </div>

      {showFilters && (
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">Filters</h3>
            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Clear all
              </button>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => toggleFilter('category', cat)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    filters.category === cat
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Colors
            </label>
            <div className="flex flex-wrap gap-2">
              {COLORS.map(color => (
                <button
                  key={color}
                  onClick={() => toggleFilter('colors', color)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    filters.colors.includes(color)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Seasons
            </label>
            <div className="flex flex-wrap gap-2">
              {SEASONS.map(season => (
                <button
                  key={season}
                  onClick={() => toggleFilter('seasons', season)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    filters.seasons.includes(season)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {season}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Occasions
            </label>
            <div className="flex flex-wrap gap-2">
              {OCCASIONS.map(occasion => (
                <button
                  key={occasion}
                  onClick={() => toggleFilter('occasions', occasion)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    filters.occasions.includes(occasion)
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                  }`}
                >
                  {occasion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            {items.length === 0
              ? 'No items in your closet yet. Add your first item!'
              : 'No items match your filters.'}
          </p>
        </div>
      )}

      <FloatingActionButton />
    </div>
  );
};

