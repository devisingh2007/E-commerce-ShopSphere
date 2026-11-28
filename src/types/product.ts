export interface ProductVariant {
  id: string;
  name: string; 
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  rating: number;
  images: string[];
  stock: number;
  variants: ProductVariant[];
}