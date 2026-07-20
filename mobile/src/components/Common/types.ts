import { ImageSourcePropType } from 'react-native';

export interface Variant {
  id: string;
  name: string;
  price: number;
  unit?: string;
}

export interface Product {
  id: string;
  title: string;
  imageUrl: string | number | ImageSourcePropType;
  description?: string;
  variants: Variant[];
  badge?: string;
}

export interface CardItem {
  id: string;
  title: string;
  imageUrl: string | number | ImageSourcePropType;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  items: CardItem[];
  products?: Product[];
}

export interface SelectedVariant extends Variant {
  productId: string;
  productTitle: string;
  productImage: string | number | ImageSourcePropType;
}