import mongoose from "mongoose";
import { unstable_cache } from "next/cache";
import { connectToDatabase } from "@/lib/mongodb";
import { PRODUCTS_CACHE_TAG } from "@/lib/cache";
import { getStaticProductIds as getJsonProductIds } from "@/lib/products-data";
import { ProductFormValues } from "@/lib/validations/product.schema";
import ProductModel, { IProduct } from "@/models/Product";
import { PaginatedProducts, Product, ProductVariant } from "@/types/product";

function makeDefaultVariants(stock: number): ProductVariant[] {
  return [
    { id: "v1", name: "Standard", inStock: stock > 0 },
    { id: "v2", name: "Black Edition", inStock: stock > 0 },
    { id: "v3", name: "Limited Edition", inStock: stock > 5 },
  ];
}

function serializeProduct(doc: IProduct): Product {
  return {
    id: doc._id.toString(),
    name: doc.name,
    slug: doc.slug,
    description: doc.description || "",
    price: doc.price,
    brand: doc.brand || "ShopSphere",
    category: doc.category,
    subCategory: doc.subCategory || "general",
    rating: doc.rating ?? 4.5,
    numReviews: doc.numReviews ?? 0,
    images:
      doc.images && doc.images.length > 0 ? doc.images : ["/images/logo.png"],
    stock: doc.stock ?? 0,
    variants:
      doc.variants && doc.variants.length > 0
        ? doc.variants.map((v) => ({
            id: v.id,
            name: v.name,
            inStock: v.inStock,
          }))
        : makeDefaultVariants(doc.stock ?? 0),
    isFeatured: Boolean(doc.isFeatured),
    isActive: doc.isActive !== false,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
  };
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export interface ProductFilterOptions {
  search?: string;
  category?: string;
  subCategory?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
  includeInactive?: boolean;
}

export async function listProducts(
  options: ProductFilterOptions = {}
): Promise<PaginatedProducts> {
  await connectToDatabase();

  const {
    search,
    category,
    subCategory,
    brand,
    minPrice,
    maxPrice,
    sort,
    page = 1,
    limit = 12,
    includeInactive = false,
  } = options;

  const query: Record<string, unknown> = {};
  if (!includeInactive) {
    query.isActive = true;
  }

  if (category) {
    query.category = { $regex: `^${escapeRegex(category)}$`, $options: "i" };
  }
  if (subCategory) {
    query.subCategory = {
      $regex: `^${escapeRegex(subCategory)}$`,
      $options: "i",
    };
  }
  if (brand) {
    query.brand = { $regex: `^${escapeRegex(brand)}$`, $options: "i" };
  }

  if (
    (typeof minPrice === "number" && !Number.isNaN(minPrice)) ||
    (typeof maxPrice === "number" && !Number.isNaN(maxPrice))
  ) {
    const priceRange: Record<string, number> = {};
    if (typeof minPrice === "number" && !Number.isNaN(minPrice)) {
      priceRange.$gte = minPrice;
    }
    if (typeof maxPrice === "number" && !Number.isNaN(maxPrice)) {
      priceRange.$lte = maxPrice;
    }
    query.price = priceRange;
  }

  if (search && search.trim()) {
    const regex = { $regex: escapeRegex(search.trim()), $options: "i" };
    query.$or = [
      { name: regex },
      { description: regex },
      { brand: regex },
      { category: regex },
    ];
  }

  let sortOption: Record<string, 1 | -1> = { createdAt: -1, _id: 1 };
  if (sort === "price-asc") sortOption = { price: 1 };
  else if (sort === "price-desc") sortOption = { price: -1 };
  else if (sort === "rating") sortOption = { rating: -1 };
  else if (sort === "name") sortOption = { name: 1 };

  const safeLimit = Math.max(1, Math.min(limit, 50));
  const total = await ProductModel.countDocuments(query);
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const skip = (currentPage - 1) * safeLimit;

  const docs = await ProductModel.find(query)
    .sort(sortOption)
    .skip(skip)
    .limit(safeLimit)
    .lean<IProduct[]>();

  return {
    products: docs.map(serializeProduct),
    total,
    page: currentPage,
    limit: safeLimit,
    totalPages,
  };
}

export async function getProductById(id: string): Promise<Product | null> {
  await connectToDatabase();

  let doc: IProduct | null = null;

  if (mongoose.Types.ObjectId.isValid(id)) {
    doc = await ProductModel.findById(id).lean<IProduct | null>();
  } else if (/^\d+$/.test(id)) {
    doc = await ProductModel.findOne({ legacyId: Number(id) }).lean<IProduct | null>();
  }

  if (!doc) {
    return null;
  }
  return serializeProduct(doc);
}

export async function createProduct(data: ProductFormValues): Promise<Product> {
  await connectToDatabase();

  const imageUrl =
    data.image && data.image.trim() !== ""
      ? data.image.trim()
      : "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&auto=format&q=80";

  const created = await ProductModel.create({
    name: data.name,
    slug: data.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    description: data.description,
    price: data.price,
    stock: data.stock,
    category: data.category,
    subCategory: data.subCategory || "general",
    brand: data.brand,
    images: [imageUrl],
    variants: makeDefaultVariants(data.stock),
    rating: 5.0,
    numReviews: 0,
    isFeatured: false,
    isActive: true,
  });

  return serializeProduct(created.toObject());
}

export async function updateProduct(
  id: string,
  updates: Partial<ProductFormValues>
): Promise<Product | null> {
  await connectToDatabase();

  const filter = mongoose.Types.ObjectId.isValid(id)
    ? { _id: id }
    : /^\d+$/.test(id)
    ? { legacyId: Number(id) }
    : null;

  if (!filter) return null;

  const updateFields: Record<string, unknown> = {};
  if (updates.name !== undefined) updateFields.name = updates.name;
  if (updates.description !== undefined)
    updateFields.description = updates.description;
  if (updates.price !== undefined) updateFields.price = updates.price;
  if (updates.stock !== undefined) {
    updateFields.stock = updates.stock;
    updateFields.variants = makeDefaultVariants(updates.stock);
  }
  if (updates.category !== undefined) updateFields.category = updates.category;
  if (updates.subCategory !== undefined)
    updateFields.subCategory = updates.subCategory || "general";
  if (updates.brand !== undefined) updateFields.brand = updates.brand;
  if (updates.image && updates.image.trim() !== "") {
    updateFields.images = [updates.image.trim()];
  }

  const updated = await ProductModel.findOneAndUpdate(
    filter,
    { $set: updateFields },
    { returnDocument: "after", runValidators: true }
  ).lean<IProduct | null>();

  return updated ? serializeProduct(updated) : null;
}

export async function deleteProduct(id: string): Promise<boolean> {
  await connectToDatabase();

  const filter = mongoose.Types.ObjectId.isValid(id)
    ? { _id: id }
    : /^\d+$/.test(id)
    ? { legacyId: Number(id) }
    : null;

  if (!filter) return false;

  const deleted = await ProductModel.findOneAndDelete(filter).lean();
  return Boolean(deleted);
}

export const getFeaturedProducts = unstable_cache(
  async (limit = 6): Promise<Product[]> => {
    try {
      await connectToDatabase();
      const docs = await ProductModel.find({ isActive: true, isFeatured: true })
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean<IProduct[]>();
      return docs.map(serializeProduct);
    } catch {
      return [];
    }
  },
  ["featured-products"],
  { revalidate: 60, tags: [PRODUCTS_CACHE_TAG] }
);

export const getCategoriesSummary = unstable_cache(
  async (): Promise<
    { name: string; count: number; subcategories: string[] }[]
  > => {
    try {
      await connectToDatabase();
      const rows = await ProductModel.aggregate<{
        _id: string;
        count: number;
        subcategories: string[];
      }>([
        { $match: { isActive: true } },
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
            subcategories: { $addToSet: "$subCategory" },
          },
        },
        { $sort: { _id: 1 } },
      ]);

      return rows.map((row) => ({
        name: row._id,
        count: row.count,
        subcategories: row.subcategories.filter(Boolean).sort(),
      }));
    } catch {
      return [];
    }
  },
  ["categories-summary"],
  { revalidate: 60, tags: [PRODUCTS_CACHE_TAG] }
);

export async function getStaticProductIds(limit = 10): Promise<string[]> {
  try {
    await connectToDatabase();
    const docs = await ProductModel.find({ isActive: true })
      .select("_id")
      .limit(limit)
      .lean<{ _id: mongoose.Types.ObjectId }[]>();
    if (docs.length > 0) {
      return docs.map((d) => d._id.toString());
    }
  } catch {
    // Fallback during offline static builds
  }
  return getJsonProductIds(limit);
}
