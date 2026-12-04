export interface ProductVariant {
  id: string;
  name: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug?: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  subCategory?: string;
  rating: number;
  numReviews?: number;
  images: string[];
  stock: number;
  variants: ProductVariant[];
  isFeatured?: boolean;
  isActive?: boolean;
  createdAt?: string;
}

export interface PaginatedProducts {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
