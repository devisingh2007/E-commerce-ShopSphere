import { z } from "zod";

export const productSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Product name must be at least 3 characters")
    .max(120, "Product name cannot exceed 120 characters"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description cannot exceed 1000 characters"),
  price: z
    .number({ message: "Price must be a valid number" })
    .positive("Price must be greater than 0"),
  stock: z
    .number({ message: "Stock must be a valid number" })
    .int("Stock must be a whole number")
    .min(0, "Stock cannot be negative"),
  category: z
    .string()
    .trim()
    .min(2, "Category is required")
    .max(60, "Category is too long"),
  subCategory: z.string().trim().max(60, "Subcategory is too long").optional(),
  brand: z
    .string()
    .trim()
    .min(2, "Brand is required")
    .max(60, "Brand is too long"),
  image: z
    .string()
    .trim()
    .url("Image must be a valid URL")
    .optional()
    .or(z.literal("")),
  isFeatured: z.boolean().optional(),
  isActive: z.boolean().optional(),
});

export const productPatchSchema = productSchema.partial();

export type ProductFormValues = z.infer<typeof productSchema>;
