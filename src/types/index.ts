export type Category = 'tops' | 'bottoms' | 'shoes' | 'dresses' | 'outerwear' | 'accessories';

export type Season = 'spring' | 'summer' | 'fall' | 'winter';

export type Occasion = 'casual' | 'work' | 'formal' | 'sport';

export type Color = 
  | 'black' | 'white' | 'gray' | 'beige' | 'brown'
  | 'red' | 'pink' | 'orange' | 'yellow'
  | 'green' | 'blue' | 'purple' | 'navy'
  | 'other';

export interface ClothingItem {
  id: string;
  image: string; // base64 or data URL
  name: string;
  category: Category;
  colors: Color[];
  seasons: Season[];
  occasions: Occasion[];
  purchaseDate?: string;
  price?: number;
  timesWorn: number;
  createdAt: string;
}

export interface Outfit {
  id: string;
  name: string;
  itemIds: string[];
  dateCreated: string;
  datesWorn: string[];
  occasion?: Occasion;
}

export interface Settings {
  preferences: {
    darkMode: boolean;
    weatherLocation?: string;
  };
  measurements?: {
    [key: string]: number;
  };
}

export interface AppData {
  items: ClothingItem[];
  outfits: Outfit[];
  settings: Settings;
}

