import { useCloset } from '../hooks/useCloset';
import { Link } from 'react-router-dom';
import { Shirt, TrendingUp, Calendar, DollarSign } from 'lucide-react';
import { getTotalValue, getOutfitStats, getMostWornItems } from '../utils/analytics';
import { ItemCard } from '../components/ItemCard';

export const Home = () => {
  const { items, outfits } = useCloset();
  const totalValue = getTotalValue(items);
  const outfitStats = getOutfitStats(outfits);
  const mostWorn = getMostWornItems(items, 3);
  const recentOutfits = [...outfits]
    .sort((a, b) => new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime())
    .slice(0, 3);

  const stats = [
    {
      label: 'Total Items',
      value: items.length,
      icon: Shirt,
      bgColor: 'bg-blue-100 dark:bg-blue-900',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: 'Total Outfits',
      value: outfitStats.totalOutfits,
      icon: Calendar,
      bgColor: 'bg-green-100 dark:bg-green-900',
      iconColor: 'text-green-600 dark:text-green-400',
    },
    {
      label: 'Closet Value',
      value: `$${totalValue.toFixed(2)}`,
      icon: DollarSign,
      bgColor: 'bg-purple-100 dark:bg-purple-900',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
    {
      label: 'Total Wears',
      value: outfitStats.totalWorn,
      icon: TrendingUp,
      bgColor: 'bg-orange-100 dark:bg-orange-900',
      iconColor: 'text-orange-600 dark:text-orange-400',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Welcome to your smart closet
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {mostWorn.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Most Worn Items
            </h2>
            <Link
              to="/closet"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {mostWorn.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      )}

      {recentOutfits.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Recent Outfits
            </h2>
            <Link
              to="/history"
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {recentOutfits.map((outfit) => (
              <Link
                key={outfit.id}
                to={`/outfit/${outfit.id}`}
                className="block bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {outfit.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {outfit.itemIds.length} items • Worn {outfit.datesWorn.length}{' '}
                  {outfit.datesWorn.length === 1 ? 'time' : 'times'}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {items.length === 0 && (
        <div className="text-center py-12">
          <Shirt className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Your closet is empty
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Start by adding your first clothing item
          </p>
          <Link
            to="/add-item"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Your First Item
          </Link>
        </div>
      )}
    </div>
  );
};

