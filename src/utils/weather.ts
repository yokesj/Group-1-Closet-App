import type { ClothingItem, Season } from '../types';

export interface WeatherData {
  temp: number;
  condition: string;
  season: Season;
}

// Simple season detection based on month
export const getCurrentSeason = (): Season => {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'fall';
  return 'winter';
};

// Mock weather API - in production, integrate with a real weather service
export const getWeatherSuggestions = async (
  items: ClothingItem[],
  occasion?: string
): Promise<ClothingItem[]> => {
  const season = getCurrentSeason();
  
  // Filter items by season and occasion
  let suggestions = items.filter(item => 
    item.seasons.includes(season)
  );
  
  if (occasion) {
    suggestions = suggestions.filter(item =>
      item.occasions.includes(occasion as any)
    );
  }
  
  // Sort by most worn (popular items)
  suggestions.sort((a, b) => b.timesWorn - a.timesWorn);
  
  return suggestions.slice(0, 10);
};

