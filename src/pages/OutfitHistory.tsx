import { useState } from 'react';
import { useCloset } from '../hooks/useCloset';
import type { Outfit } from '../types';
import { markOutfitWorn, deleteOutfit } from '../utils/storage';
import { Calendar, Trash2, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export const OutfitHistory = () => {
  const { outfits, items, refreshData } = useCloset();
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );

  const handleMarkWorn = (outfitId: string) => {
    markOutfitWorn(outfitId, new Date(selectedDate).toISOString());
    refreshData();
  };

  const handleDelete = (outfitId: string) => {
    if (confirm('Are you sure you want to delete this outfit?')) {
      deleteOutfit(outfitId);
      refreshData();
    }
  };

  const getOutfitItems = (outfit: Outfit) => {
    return outfit.itemIds.map(id => items.find(item => item.id === id)).filter(Boolean);
  };

  const sortedOutfits = [...outfits].sort(
    (a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Outfit History
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Track when you wear your outfits
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Mark outfit as worn on:
        </label>
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-gray-400" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {sortedOutfits.length > 0 ? (
        <div className="space-y-4">
          {sortedOutfits.map((outfit) => {
            const outfitItems = getOutfitItems(outfit);
            const lastWorn = outfit.datesWorn.length > 0
              ? new Date(outfit.datesWorn[outfit.datesWorn.length - 1]).toLocaleDateString()
              : 'Never';

            return (
              <div
                key={outfit.id}
                className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {outfit.name}
                    </h3>
                    <div className="flex flex-wrap gap-2 mt-2 text-sm text-gray-600 dark:text-gray-400">
                      <span>{outfitItems.length} items</span>
                      <span>•</span>
                      <span>Worn {outfit.datesWorn.length} {outfit.datesWorn.length === 1 ? 'time' : 'times'}</span>
                      <span>•</span>
                      <span>Last worn: {lastWorn}</span>
                      {outfit.occasion && (
                        <>
                          <span>•</span>
                          <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded">
                            {outfit.occasion}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleMarkWorn(outfit.id)}
                      className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      title="Mark as worn"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(outfit.id)}
                      className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      title="Delete outfit"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {outfitItems.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4">
                    {outfitItems.map((item) => (
                      <div key={item!.id} className="relative">
                        <img
                          src={item!.image}
                          alt={item!.name}
                          className="w-full aspect-square object-cover rounded-lg"
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 rounded-b-lg">
                          {item!.name}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {outfit.datesWorn.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Wear History:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {outfit.datesWorn.map((date, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs"
                        >
                          {new Date(date).toLocaleDateString()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            No outfits created yet
          </p>
          <Link
            to="/create-outfit"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Your First Outfit
          </Link>
        </div>
      )}
    </div>
  );
};

