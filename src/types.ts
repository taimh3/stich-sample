export interface ColorOption {
  name: string;
  hex: string;
  image?: string; // Optional color-specific image overrides
}

export interface Product {
  id: string;
  name: string;
  price: number; // in VND, e.g., 2450000
  description: string;
  images: string[];
  category: 'shirt' | 'dress' | 'pants' | 'blazer' | 'shoes' | 'bag' | 'accessories' | 'outerwear';
  gender: 'men' | 'women' | 'unisex';
  sizes: string[];
  colors: ColorOption[];
  details: string[];
  stylingTips: string;
  shippingInfo: string;
  isNew?: boolean;
  isBestSeller?: boolean;
  inStock: boolean;
}

export interface CartItem {
  id: string; // unique cart item id: compound of product.id + size + color
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: ColorOption;
}

export type Screen = 'home' | 'collection' | 'detail' | 'wishlist' | 'checkout';

export interface FilterState {
  sizes: string[];
  colors: string[];
  priceRange: [number, number];
  categories: string[];
  sortOption: 'newest' | 'price-asc' | 'price-desc' | 'popular';
  gender: 'all' | 'men' | 'women' | 'accessories';
}
