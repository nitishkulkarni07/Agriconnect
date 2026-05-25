/**
 * AgriConnect India - Type Definitions
 */

export type UserRole = 'farmer' | 'trader';

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: UserRole;
  state: string;
  district: string;
  address: string;
  joinedAt: string;
}

export interface CropListing {
  id: string;
  traderId: string;
  traderName: string;
  traderPhone: string;
  traderLocation: string;
  commodityName: string;
  category: string; // grain, vegetable, fruit, pulse, spice, oilseed
  quantityVal: number; // in Quintals or Kgs
  quantityUnit: string; // 'q' or 'kg'
  pricePerUnit: number; // in INR
  state: string;
  district: string;
  isAvailable: boolean;
  postedAt: string;
}

export interface PurchaseRecord {
  id: string;
  farmerId: string;
  cropListingId: string;
  commodityName: string;
  traderName: string;
  traderPhone: string;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  totalPrice: number;
  purchaseDate: string;
  status: 'pending' | 'completed' | 'cancelled';
}

export interface GovScheme {
  id: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  eligibility: string[];
  benefits: string[];
  officialUrl: string;
}

export interface MandiRate {
  id: string;
  state: string;
  mandiName: string;
  commodity: string;
  variety: string;
  minPrice: number; // in INR/Quintal
  maxPrice: number; // in INR/Quintal
  modalPrice: number; // in INR/Quintal
  updatedAt: string;
}

export interface NewsAlert {
  id: string;
  title: string;
  category: 'alert' | 'news' | 'announcement';
  severity: 'low' | 'medium' | 'high' | 'info';
  source: string;
  content: string;
  publishedAt: string;
}
