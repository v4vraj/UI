export type UserRole = 'LOB Manager' | 'User';

export type LOB = 'BHPS' | 'APPS' | '4 PICS' | 'End Consumer Data';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  lob: LOB;
}

export interface Visualization {
  id: string;
  lobId: string;
  inputImage: string;
  outputImage: string;
  productsUsed: Product[];
  dateCreated: string;
  createdBy: string;
}

export interface Product {
  sku: string;
  name: string;
  category: string;
  color?: string;
}

export interface AnalyticsData {
  totalVisualizations: number;
  interiors: number;
  exteriors: number;
  topShades: string[];
  topTextures: string[];
  topWallpapers: string[];
  trendData: Array<{ date: string; count: number }>;
  topPincodes: Array<{ pincode: string; visualizations: number }>;
  latestPrompts: string[];
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string, lob: LOB) => Promise<void>;
  logout: () => void;
}
