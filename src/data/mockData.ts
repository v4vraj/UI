import { User, Visualization, AnalyticsData, Product } from '../types';

export const MOCK_USERS: Record<string, User & { password: string }> = {
  'lob_manager@bhps.com': {
    id: '1',
    email: 'lob_manager@bhps.com',
    password: 'password123',
    name: 'Rajesh Kumar',
    role: 'LOB Manager',
    lob: 'BHPS',
  },
  'user@bhps.com': {
    id: '2',
    email: 'user@bhps.com',
    password: 'password123',
    name: 'Priya Singh',
    role: 'User',
    lob: 'BHPS',
  },
  'lob_manager@apps.com': {
    id: '3',
    email: 'lob_manager@apps.com',
    password: 'password123',
    name: 'Amit Patel',
    role: 'LOB Manager',
    lob: 'APPS',
  },
  'user@apps.com': {
    id: '4',
    email: 'user@apps.com',
    password: 'password123',
    name: 'Neha Gupta',
    role: 'User',
    lob: 'APPS',
  },
};

const MOCK_PRODUCTS: Product[] = [
  { sku: '6028', name: 'Shade: Teal', category: 'Shade', color: '#2d5f5f' },
  { sku: '6029', name: 'Wallpaper: Damask Grey', category: 'Wallpaper', color: '#808080' },
  { sku: '6028', name: 'Texture: Concrete', category: 'Texture', color: '#888888' },
  { sku: '0023', name: 'Shade: Teal', category: 'Shade', color: '#2d5f5f' },
  { sku: '0023', name: 'Wallpaper: Damask', category: 'Wallpaper', color: '#707070' },
  { sku: '0024', name: 'Texture: Concrete', category: 'Texture', color: '#909090' },
];

export const MOCK_VISUALIZATIONS: Visualization[] = [
  // BHPS visualizations
  {
    id: '1',
    lobId: 'BHPS',
    inputImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
    outputImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
    productsUsed: MOCK_PRODUCTS.slice(0, 3),
    dateCreated: '2023-10-15',
    createdBy: 'user@bhps.com',
  },
  {
    id: '2',
    lobId: 'BHPS',
    inputImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
    outputImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
    productsUsed: MOCK_PRODUCTS.slice(1, 4),
    dateCreated: '2023-10-20',
    createdBy: 'lob_manager@bhps.com',
  },
  {
    id: '3',
    lobId: 'BHPS',
    inputImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    outputImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    productsUsed: MOCK_PRODUCTS.slice(2, 5),
    dateCreated: '2023-10-25',
    createdBy: 'user@bhps.com',
  },
  // APPS visualizations
  {
    id: '4',
    lobId: 'APPS',
    inputImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    outputImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
    productsUsed: MOCK_PRODUCTS.slice(0, 2),
    dateCreated: '2023-10-18',
    createdBy: 'user@apps.com',
  },
  {
    id: '5',
    lobId: 'APPS',
    inputImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
    outputImage: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop',
    productsUsed: MOCK_PRODUCTS.slice(1, 3),
    dateCreated: '2023-10-22',
    createdBy: 'lob_manager@apps.com',
  },
];

export const MOCK_ANALYTICS: Record<string, AnalyticsData> = {
  BHPS: {
    totalVisualizations: 39831,
    interiors: 25000,
    exteriors: 14831,
    topShades: ['#2d5f5f', '#4a8a8a', '#1a4444', '#5a9a9a', '#3d7070'],
    topTextures: ['Damask Grey', 'Concrete', 'Woven', 'Brushed', 'Smooth'],
    topWallpapers: ['Pattern A', 'Pattern B', 'Pattern C', 'Geometric', 'Floral'],
    trendData: [
      { date: 'Jan 2022', count: 100 },
      { date: 'Apr 2022', count: 180 },
      { date: 'Mar 2022', count: 120 },
      { date: 'May 2023', count: 220 },
      { date: 'Jun 2023', count: 200 },
      { date: 'Sep 2023', count: 150 },
      { date: 'Nov 2023', count: 250 },
    ],
    topPincodes: [
      { pincode: '900311', visualizations: 1091 },
      { pincode: '900574', visualizations: 1377 },
      { pincode: '906303', visualizations: 967 },
      { pincode: '906734', visualizations: 854 },
    ],
    latestPrompts: [
      'Cozy modern living room',
      'Mediterranean exterior',
      'Minimalist bedroom design',
      'Nordic living room',
      'Craftsman design exterior',
      'Cozy modern livin design',
      'Minimalist bedroom design',
    ],
  },
  APPS: {
    totalVisualizations: 25000,
    interiors: 18000,
    exteriors: 7000,
    topShades: ['#1a4444', '#2d5f5f', '#4a8a8a', '#5a9a9a', '#3d7070'],
    topTextures: ['Smooth', 'Woven', 'Brushed', 'Damask Grey', 'Concrete'],
    topWallpapers: ['Floral', 'Geometric', 'Pattern C', 'Pattern B', 'Pattern A'],
    trendData: [
      { date: 'Jan 2022', count: 80 },
      { date: 'Apr 2022', count: 140 },
      { date: 'Mar 2022', count: 100 },
      { date: 'May 2023', count: 180 },
      { date: 'Jun 2023', count: 160 },
      { date: 'Sep 2023', count: 120 },
      { date: 'Nov 2023', count: 200 },
    ],
    topPincodes: [
      { pincode: '400001', visualizations: 850 },
      { pincode: '400002', visualizations: 720 },
      { pincode: '400003', visualizations: 650 },
      { pincode: '400004', visualizations: 580 },
    ],
    latestPrompts: [
      'Modern apartment design',
      'Industrial style exterior',
      'Scandinavian interior',
      'Contemporary living room',
      'Modern office design',
      'Minimalist apartment',
    ],
  },
};
