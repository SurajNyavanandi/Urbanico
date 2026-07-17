/**
 * Extended Types for Products with Variants
 * File: mobile/src/components/Common/types.ts
 */

export interface Variant {
  id: string;
  name: string;
  price: number;
  unit?: string; // e.g., "KG", "Ton", etc.
}

export interface Product {
  id: string;
  title: string;
  imageUrl: string; // Can be emoji or image URL
  description?: string;
  variants: Variant[];
  badge?: string;
}

export interface CardItem {
  id: string;
  title: string;
  imageUrl: string;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  items: CardItem[];
  products?: Product[]; // New field to support detailed products
}

export interface SelectedVariant extends Variant {
  productId: string;
  productTitle: string;
  productImage: string;
}