export type NavPage = 'home' | 'explore' | 'yatra-planner' | 'temples' | 'festivals' | 'my-trips';

export interface Temple {
  id: string;
  name: string;
  tag: string;
  deity: string;
  city: string;
  state: string;
  description: string;
  fullHistory?: string;
  image: string;
  darshanTimings: string;
  aartiTimings: string[];
  dressCode: string;
  accessibility: string;
  prasad: string;
  significance: string;
  circuit?: 'Jyotirlinga' | 'Char Dham' | 'Shaktipeeth' | 'Panch Kedar' | 'Divya Desam' | 'Ancient Shrine';
  rating?: number;
  entryFee?: string;
}

export interface TimelineItem {
  id: string;
  time: string;
  title: string;
  description: string;
  location?: string;
  category?: 'aarti' | 'darshan' | 'ritual' | 'heritage' | 'food' | 'rest';
  duration?: string;
  tips?: string;
}

export interface DayItinerary {
  dayNumber: number;
  title: string;
  theme?: string;
  items: TimelineItem[];
}

export interface WisdomItem {
  icon: string;
  title: string;
  description: string;
  category: 'food' | 'accessibility' | 'attire' | 'custom' | 'ritual';
}

export interface Destination {
  id: string;
  name: string;
  subtitle: string;
  state: string;
  country: string;
  heroImage: string;
  description: string;
  bestTime: string;
  templeCount: string;
  overviewTitle: string;
  overviewText: string;
  features: {
    icon: string;
    title: string;
    description: string;
    accentColor: string;
  }[];
  temples: Temple[];
  itinerary: DayItinerary[];
  wisdom: WisdomItem[];
  weather: {
    temp: number;
    unit: string;
    condition: string;
    icon: string;
    aqi?: string;
    humidity?: string;
  };
  mapImage: string;
  mapPoints: {
    id: string;
    name: string;
    type: 'temple' | 'ghat' | 'ashram' | 'boat' | 'food';
    coords: { x: number; y: number }; // percentage on map
    description: string;
    timing?: string;
  }[];
}

export interface Festival {
  id: string;
  name: string;
  hindiName?: string;
  month: string;
  date2025: string;
  significance: string;
  keyLocations: string[];
  rituals: string[];
  image: string;
  highlightBadge: string;
}

export interface SavedTrip {
  id: string;
  destination: string;
  title: string;
  startDate: string;
  endDate: string;
  days: number;
  devotees: number;
  status: 'upcoming' | 'completed' | 'draft';
  customNotes?: string;
  checklist: { id: string; text: string; completed: boolean }[];
  itinerary: DayItinerary[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestions?: string[];
}
