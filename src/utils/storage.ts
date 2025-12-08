import type { AppData, ClothingItem, Outfit, Settings } from '../types';

const STORAGE_KEY = 'smart-closet-data';

const defaultData: AppData = {
  items: [],
  outfits: [],
  settings: {
    preferences: {
      darkMode: false,
    },
  },
};

export const loadData = (): AppData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading data from localStorage:', error);
  }
  return defaultData;
};

export const saveData = (data: AppData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving data to localStorage:', error);
  }
};

export const addItem = (item: ClothingItem): void => {
  const data = loadData();
  data.items.push(item);
  saveData(data);
};

export const updateItem = (id: string, updates: Partial<ClothingItem>): void => {
  const data = loadData();
  const index = data.items.findIndex(item => item.id === id);
  if (index !== -1) {
    data.items[index] = { ...data.items[index], ...updates };
    saveData(data);
  }
};

export const deleteItem = (id: string): void => {
  const data = loadData();
  data.items = data.items.filter(item => item.id !== id);
  // Also remove from outfits
  data.outfits = data.outfits.map(outfit => ({
    ...outfit,
    itemIds: outfit.itemIds.filter(itemId => itemId !== id),
  })).filter(outfit => outfit.itemIds.length > 0);
  saveData(data);
};

export const addOutfit = (outfit: Outfit): void => {
  const data = loadData();
  data.outfits.push(outfit);
  saveData(data);
};

export const updateOutfit = (id: string, updates: Partial<Outfit>): void => {
  const data = loadData();
  const index = data.outfits.findIndex(outfit => outfit.id === id);
  if (index !== -1) {
    data.outfits[index] = { ...data.outfits[index], ...updates };
    saveData(data);
  }
};

export const deleteOutfit = (id: string): void => {
  const data = loadData();
  data.outfits = data.outfits.filter(outfit => outfit.id !== id);
  saveData(data);
};

export const markOutfitWorn = (outfitId: string, date: string = new Date().toISOString()): void => {
  const data = loadData();
  const outfit = data.outfits.find(o => o.id === outfitId);
  if (outfit) {
    if (!outfit.datesWorn.includes(date)) {
      outfit.datesWorn.push(date);
      // Increment timesWorn for each item in the outfit
      outfit.itemIds.forEach(itemId => {
        const item = data.items.find(i => i.id === itemId);
        if (item) {
          item.timesWorn += 1;
        }
      });
      saveData(data);
    }
  }
};

export const updateSettings = (settings: Partial<Settings>): void => {
  const data = loadData();
  data.settings = { ...data.settings, ...settings };
  saveData(data);
};

