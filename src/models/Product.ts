import mongoose, { Schema, Model } from "mongoose";

export interface IProductVariant {
  id: string;
  name: string;
  inStock: boolean;
}

export interface IProduct {
  _id: mongoose.Types.ObjectId;
  legacyId?: number;
  name: string;
  slug?: string;
  description?: string;
  price: number;
  stock: number;
  category: string;
  subCategory?: string;
  brand: string;
  images: string[];
  variants: IProductVariant[];
  rating: number;
  numReviews: number;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const variantSchema = new Schema<IProductVariant>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    inStock: { type: Boolean, default: true },
  },
  { _id: false }
);

const productSchema = new Schema<IProduct>(
  {
    legacyId: { type: Number, index: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    description: { type: String, trim: true, default: "" },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    category: { type: String, required: true, trim: true, index: true },
    subCategory: { type: String, trim: true, default: "general" },
    brand: { type: String, trim: true, default: "ShopSphere" },
    images: { type: [String], default: [] },
    variants: { type: [variantSchema], default: [] },
    rating: { type: Number, default: 4.5, min: 0, max: 5 },
    numReviews: { type: Number, default: 0, min: 0 },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

const ProductModel: Model<IProduct> =
  (mongoose.models.Product as Model<IProduct>) ||
  mongoose.model<IProduct>("Product", productSchema);

export default ProductModel;
