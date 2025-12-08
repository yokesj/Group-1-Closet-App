import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Modal } from '../components/Modal';
import { ImageUpload } from '../components/ImageUpload';
import type { ClothingItem, Category, Color, Season, Occasion } from '../types';
import { addItem, updateItem, loadData } from '../utils/storage';
import { useCloset } from '../hooks/useCloset';

const CATEGORIES: Category[] = ['tops', 'bottoms', 'shoes', 'dresses', 'outerwear', 'accessories'];
const COLORS: Color[] = ['black', 'white', 'gray', 'beige', 'brown', 'red', 'pink', 'orange', 'yellow', 'green', 'blue', 'purple', 'navy', 'other'];
const SEASONS: Season[] = ['spring', 'summer', 'fall', 'winter'];
const OCCASIONS: Occasion[] = ['casual', 'work', 'formal', 'sport'];

export const AddEditItem = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const { refreshData } = useCloset();
  const isEdit = !!id;

  const [formData, setFormData] = useState<Partial<ClothingItem>>({
    name: '',
    category: 'tops',
    colors: [],
    seasons: [],
    occasions: [],
    image: '',
    purchaseDate: '',
    price: undefined,
  });

  useEffect(() => {
    if (isEdit && id) {
      const data = loadData();
      const item = data.items.find(i => i.id === id);
      if (item) {
        setFormData({
          name: item.name,
          category: item.category,
          colors: item.colors,
          seasons: item.seasons,
          occasions: item.occasions,
          image: item.image,
          purchaseDate: item.purchaseDate || '',
          price: item.price,
        });
      }
    }
  }, [id, isEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.category || !formData.image) {
      alert('Please fill in all required fields');
      return;
    }

    if (isEdit && id) {
      updateItem(id, formData);
    } else {
      const newItem: ClothingItem = {
        id: crypto.randomUUID(),
        name: formData.name!,
        category: formData.category!,
        colors: formData.colors || [],
        seasons: formData.seasons || [],
        occasions: formData.occasions || [],
        image: formData.image!,
        purchaseDate: formData.purchaseDate,
        price: formData.price,
        timesWorn: 0,
        createdAt: new Date().toISOString(),
      };
      addItem(newItem);
    }

    refreshData();
    navigate('/closet');
  };

  const toggleArray = <T,>(array: T[], value: T): T[] => {
    return array.includes(value)
      ? array.filter(item => item !== value)
      : [...array, value];
  };

  return (
    <Modal
      isOpen={true}
      onClose={() => navigate('/closet')}
      title={isEdit ? 'Edit Item' : 'Add New Item'}
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <ImageUpload
          value={formData.image}
          onChange={(image) => setFormData({ ...formData, image })}
        />

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Name *
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Category *
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Colors
          </label>
          <div className="flex flex-wrap gap-2">
            {COLORS.map(color => (
              <button
                key={color}
                type="button"
                onClick={() => setFormData({
                  ...formData,
                  colors: toggleArray(formData.colors || [], color),
                })}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  formData.colors?.includes(color)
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
                type="button"
                onClick={() => setFormData({
                  ...formData,
                  seasons: toggleArray(formData.seasons || [], season),
                })}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  formData.seasons?.includes(season)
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
                type="button"
                onClick={() => setFormData({
                  ...formData,
                  occasions: toggleArray(formData.occasions || [], occasion),
                })}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  formData.occasions?.includes(occasion)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {occasion}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Purchase Date
            </label>
            <input
              type="date"
              value={formData.purchaseDate}
              onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Price ($)
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={formData.price || ''}
              onChange={(e) => setFormData({
                ...formData,
                price: e.target.value ? parseFloat(e.target.value) : undefined,
              })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate('/closet')}
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            {isEdit ? 'Update' : 'Add'} Item
          </button>
        </div>
      </form>
    </Modal>
  );
};

