import type { ClothingItem } from '../types';
import { Trash2, Edit } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { deleteItem } from '../utils/storage';
import { useCloset } from '../hooks/useCloset';

interface ItemCardProps {
  item: ClothingItem;
}

export const ItemCard = ({ item }: ItemCardProps) => {
  const navigate = useNavigate();
  const { refreshData } = useCloset();

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this item?')) {
      deleteItem(item.id);
      refreshData();
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/edit-item/${item.id}`);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
      <div className="relative aspect-square">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
          <button
            onClick={handleEdit}
            className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
            aria-label="Edit item"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors"
            aria-label="Delete item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 dark:text-white truncate">
          {item.name}
        </h3>
        <div className="flex flex-wrap gap-1 mt-2">
          {item.colors.slice(0, 3).map((color) => (
            <span
              key={color}
              className="px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
            >
              {color}
            </span>
          ))}
        </div>
        <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
          Worn {item.timesWorn} {item.timesWorn === 1 ? 'time' : 'times'}
        </div>
      </div>
    </div>
  );
};

