export type CategoryId = 'clothing' | 'shoes' | 'accessories';
export type BadgeId = '' | 'new' | 'sale' | 'best';
export type Filter = 'all' | CategoryId;
export type OwnerTab = 'add' | 'manage' | 'settings';

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  /** data URL (owner uploads) or "asset:<key>" for built-in sample images */
  image: string;
  price?: string;
  sizes?: string;
  description?: string;
  badge?: BadgeId;
  createdAt: number;
}

export type NewProduct = Omit<Product, 'id' | 'createdAt'>;

export interface Settings {
  phone: string;
  whatsapp: string;
  hoursWeek: string;
  hoursFriday: string;
  facebook: string;
  instagram: string;
  passwordHash: string;
}
