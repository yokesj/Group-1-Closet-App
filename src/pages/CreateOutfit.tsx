import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCloset } from '../hooks/useCloset';
import type { Occasion } from '../types';
import { addOutfit } from '../utils/storage';
import { ItemCard } from '../components/ItemCard';
import { X, Save } from 'lucide-react';

const OCCASIONS: Occasion[] = ['casual', 'work', 'formal', 'sport'];

export const CreateOutfit = () => {
  const navigate = useNavigate();
  const { items, refreshData } = useCloset();
  const [outfitName, setOutfitName] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [occasion, setOccasion] = useState<Occasion | undefined>();
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const selectedItemObjects = useMemo(() => {
    return items.filter(item => selectedItems.includes(item.id));
  }, [items, selectedItems]);

  const filteredItems = useMemo(() => {
    if (filterCategory === 'all') return items;
    return items.filter(item => item.category === filterCategory);
  }, [items, filterCategory]);

  const toggleItem = (itemId: string) => {
    setSelectedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const removeItem = (itemId: string) => {
    setSelectedItems(prev => prev.filter(id => id !== itemId));
  };

  const handleSave = () => {
    if (!outfitName.trim()) {
      alert('Please enter an outfit name');
      return;
    }

    if (selectedItems.length === 0) {
      alert('Please select at least one item');
      return;
    }

    const newOutfit = {
      id: crypto.randomUUID(),
      name: outfitName,
      itemIds: selectedItems,
      dateCreated: new Date().toISOString(),
      datesWorn: [],
      occasion,
    };

    addOutfit(newOutfit);
    refreshData();
    navigate('/history');
  };

  const categories = ['all', 'tops', 'bottoms', 'shoes', 'dresses', 'outerwear', 'accessories'];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Create Outfit
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Select items to build your outfit
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Outfit Name *
          </label>
          <input
            type="text"
            value={outfitName}
            onChange={(e) => setOutfitName(e.target.value)}
            placeholder="e.g., Casual Friday Look"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Occasion (optional)
          </label>
          <div className="flex flex-wrap gap-2">
            {OCCASIONS.map(occ => (
              <button
                key={occ}
                onClick={() => setOccasion(occasion === occ ? undefined : occ)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  occasion === occ
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedItemObjects.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
            Selected Items ({selectedItemObjects.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {selectedItemObjects.map((item) => (
              <div key={item.id} className="relative">
                <div className="opacity-50">
                  <ItemCard item={item} />
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors z-10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Select Items
          </h2>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filteredItems.map((item) => {
              const isSelected = selectedItems.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`cursor-pointer transition-all ${
                    isSelected ? 'ring-4 ring-blue-500 rounded-lg' : ''
                  }`}
                >
                  <ItemCard item={item} />
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
            <p className="text-gray-600 dark:text-gray-400">
              No items in this category
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-24 right-4 z-40">
        <button
          onClick={handleSave}
          disabled={selectedItems.length === 0 || !outfitName.trim()}
          className="px-6 py-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
        >
          <Save className="w-5 h-5" />
          Save Outfit
        </button>
      </div>
    </div>
  );
};

