
export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  groundingChunks?: any[];
  feedback?: 'positive' | 'negative';
}

export interface SavedItem {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
  type: 'recommendation' | 'analysis' | 'comparison';
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

export interface Project {
  id: string;
  name: string;
  price: string;
  // Added displayPrice property to fix type errors in hardcoded hotspots data
  displayPrice?: string;
  pos: { x: number; y: number };
  image: string;
  lat?: number;
  lng?: number;
}

export interface Hotspot {
  id: string;
  name: string;
  priceRange: string;
  yield: string;
  type: 'IT Hub' | 'Residential' | 'Premium' | 'Emerging';
  coords: string;
  position: { x: number; y: number };
  projects?: Project[];
  lat?: number;
  lng?: number;
}
