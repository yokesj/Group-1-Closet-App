import { useState, useEffect } from 'react';
import type { AppData } from '../types';
import { loadData, saveData } from '../utils/storage';

export const useCloset = () => {
  const [data, setData] = useState<AppData>(loadData());

  useEffect(() => {
    saveData(data);
  }, [data]);

  const refreshData = () => {
    setData(loadData());
  };

  return {
    items: data.items,
    outfits: data.outfits,
    settings: data.settings,
    refreshData,
    setData,
  };
};

