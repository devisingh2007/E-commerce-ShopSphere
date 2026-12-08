import productsJson from "@/data/products.json";
import { Product, ProductVariant } from "@/types/product";

interface RawProduct {
  id: number;
  name: string;
  slug?: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  subcategory?: string;
  brand?: string;
  image?: string;
  rating?: number;
  reviewCount?: number;
  isFeatured?: boolean;
  isActive?: boolean;
}

export function makeDefaultVariants(stock: number): ProductVariant[] {
  return [
    { id: "v1", name: "Standard", inStock: stock > 0 },
    { id: "v2", name: "Black Edition", inStock: stock > 0 },
    { id: "v3", name: "Limited Edition", inStock: stock > 5 },
  ];
}

const ALL_PRODUCTS: Product[] = (productsJson as RawProduct[])
  .filter((item) => item.isActive !== false)
  .map((raw) => ({
    id: String(raw.id),
    name: raw.name,
    slug: raw.slug,
    description: raw.description,
    price: raw.price,
    brand: raw.brand || "ShopSphere",
    category: raw.category,
    subCategory: raw.subcategory || "general",
    rating: raw.rating ?? 4.5,
    numReviews: raw.reviewCount ?? 0,
    images: raw.image ? [raw.image] : ["/images/logo.png"],
    stock: raw.stock ?? 0,
    variants: makeDefaultVariants(raw.stock ?? 0),
    isFeatured: Boolean(raw.isFeatured),
    isActive: raw.isActive !== false,
  }));

export function getStaticProductIds(limit = 10): string[] {
  return ALL_PRODUCTS.slice(0, limit).map((p) => p.id);
}
