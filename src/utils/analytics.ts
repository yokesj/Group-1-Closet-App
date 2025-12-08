import type { ClothingItem, Outfit } from '../types';

export const calculateCostPerWear = (item: ClothingItem): number => {
  if (!item.price || item.timesWorn === 0) return 0;
  return item.price / item.timesWorn;
};

export const getMostWornItems = (items: ClothingItem[], limit: number = 5): ClothingItem[] => {
  return [...items]
    .sort((a, b) => b.timesWorn - a.timesWorn)
    .slice(0, limit);
};

export const getLeastWornItems = (items: ClothingItem[], limit: number = 5): ClothingItem[] => {
  return [...items]
    .sort((a, b) => a.timesWorn - b.timesWorn)
    .slice(0, limit);
};

export const getTotalValue = (items: ClothingItem[]): number => {
  return items.reduce((sum, item) => sum + (item.price || 0), 0);
};

export const getCategoryStats = (items: ClothingItem[]) => {
  const stats: Record<string, number> = {};
  items.forEach(item => {
    stats[item.category] = (stats[item.category] || 0) + 1;
  });
  return stats;
};

export const getOutfitStats = (outfits: Outfit[]) => {
  const totalOutfits = outfits.length;
  const totalWorn = outfits.reduce((sum, outfit) => sum + outfit.datesWorn.length, 0);
  const avgWearsPerOutfit = totalOutfits > 0 ? totalWorn / totalOutfits : 0;
  
  return {
    totalOutfits,
    totalWorn,
    avgWearsPerOutfit: Math.round(avgWearsPerOutfit * 10) / 10,
  };
};

