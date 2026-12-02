export type Category = 'all' | 'clothing' | 'shoes' | 'new';

export interface Product {
  id: string;
  name: string;
  category: 'clothing' | 'shoes';
  kind: string;
  price: number;
  oldPrice?: number;
  image: string;
  imagePosition?: string;
  badge?: string;
  sizes: string[];
  description: string;
  isNew?: boolean;
}

export interface StoreSettings {
  phone: string;
  address: string;
  instagram: string;
  facebook: string;
  pin: string;
}

export interface Review {
  id: number;
  name: string;
  initials: string;
  rating: number;
  date: string;
  text: string;
  source: string;
}
