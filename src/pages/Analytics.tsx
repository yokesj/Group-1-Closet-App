import { useCloset } from '../hooks/useCloset';
import {
  calculateCostPerWear,
  getMostWornItems,
  getLeastWornItems,
  getTotalValue,
  getCategoryStats,
  getOutfitStats,
} from '../utils/analytics';
import { TrendingUp, TrendingDown, DollarSign, BarChart3 } from 'lucide-react';
import { ItemCard } from '../components/ItemCard';

export const Analytics = () => {
  const { items, outfits } = useCloset();
  const totalValue = getTotalValue(items);
  const outfitStats = getOutfitStats(outfits);
  const categoryStats = getCategoryStats(items);
  const mostWorn = getMostWornItems(items, 5);
  const leastWorn = getLeastWornItems(items, 5);

  const itemsWithCostPerWear = items
    .filter(item => item.price && item.timesWorn > 0)
    .map(item => ({
      ...item,
      costPerWear: calculateCostPerWear(item),
    }))
    .sort((a, b) => a.costPerWear - b.costPerWear);

  const avgCostPerWear = itemsWithCostPerWear.length > 0
    ? itemsWithCostPerWear.reduce((sum, item) => sum + item.costPerWear, 0) / itemsWithCostPerWear.length
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Analytics
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Insights into your closet usage
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Closet Value
            </h2>
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            ${totalValue.toFixed(2)}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Total value of {items.length} items
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Average Cost per Wear
            </h2>
            <BarChart3 className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            ${avgCostPerWear.toFixed(2)}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
            Based on {itemsWithCostPerWear.length} items with price data
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Outfit Stats
            </h2>
            <TrendingUp className="w-6 h-6 text-purple-600" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Total Outfits:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {outfitStats.totalOutfits}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Total Wears:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {outfitStats.totalWorn}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Avg Wears/Outfit:</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {outfitStats.avgWearsPerOutfit}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
              Category Breakdown
            </h2>
            <BarChart3 className="w-6 h-6 text-orange-600" />
          </div>
          <div className="space-y-2">
            {Object.entries(categoryStats).map(([category, count]) => (
              <div key={category} className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400 capitalize">
                  {category}:
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {mostWorn.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Most Worn Items
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {mostWorn.map((item) => (
              <div key={item.id} className="relative">
                <ItemCard item={item} />
                {item.price && item.timesWorn > 0 && (
                  <div className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">
                    ${calculateCostPerWear(item).toFixed(2)}/wear
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {leastWorn.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <TrendingDown className="w-5 h-5 text-red-600" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Least Worn Items
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {leastWorn.map((item) => (
              <div key={item.id} className="relative">
                <ItemCard item={item} />
                {item.price && item.timesWorn > 0 && (
                  <div className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                    ${calculateCostPerWear(item).toFixed(2)}/wear
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {itemsWithCostPerWear.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Best Value Items (Lowest Cost per Wear)
          </h2>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
            <div className="space-y-3">
              {itemsWithCostPerWear.slice(0, 10).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Worn {item.timesWorn} times
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-green-600">
                      ${item.costPerWear.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      per wear
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

