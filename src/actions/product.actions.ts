"use server";

import { redirect } from "next/navigation";
import { isAdminRequest } from "@/lib/auth-helpers";
import { revalidateProductCaches } from "@/lib/cache";
import {
  createProduct,
  deleteProduct,
  getProductById,
  updateProduct,
} from "@/lib/services/product.service";
import { productSchema } from "@/lib/validations/product.schema";

export interface ProductActionState {
  success: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
  submittedData?: Record<string, string>;
}

function parseFormBoolean(value: FormDataEntryValue | null): boolean {
  if (value === null) return false;
  const normalized = value.toString().toLowerCase();
  return normalized === "true" || normalized === "on" || normalized === "1";
}

function readProductFormData(formData: FormData) {
  const isFeatured = parseFormBoolean(formData.get("isFeatured"));
  const isActive = parseFormBoolean(formData.get("isActive"));

  const rawStrings = {
    name: formData.get("name")?.toString() ?? "",
    description: formData.get("description")?.toString() ?? "",
    price: formData.get("price")?.toString() ?? "",
    stock: formData.get("stock")?.toString() ?? "",
    category: formData.get("category")?.toString() ?? "",
    subCategory: formData.get("subCategory")?.toString() ?? "",
    brand: formData.get("brand")?.toString() ?? "",
    image: formData.get("image")?.toString() ?? "",
    isFeatured: String(isFeatured),
    isActive: String(isActive),
  };

  const parsedInput = {
    name: rawStrings.name,
    description: rawStrings.description,
    price: rawStrings.price === "" ? NaN : Number(rawStrings.price),
    stock: rawStrings.stock === "" ? NaN : Number(rawStrings.stock),
    category: rawStrings.category,
    subCategory: rawStrings.subCategory || undefined,
    brand: rawStrings.brand,
    image: rawStrings.image,
    isFeatured,
    isActive,
  };

  return { rawStrings, parsedInput };
}

export async function createProductAction(
  prevState: ProductActionState | null,
  formData: FormData
): Promise<ProductActionState> {
  const allowed = await isAdminRequest();
  if (!allowed) {
    return {
      success: false,
      message: "Unauthorized: Admin access is required to create products.",
    };
  }

  const { rawStrings, parsedInput } = readProductFormData(formData);
  const validated = productSchema.safeParse(parsedInput);

  if (!validated.success) {
    return {
      success: false,
      message: "Please fix the highlighted validation errors.",
      fieldErrors: validated.error.flatten().fieldErrors,
      submittedData: rawStrings,
    };
  }

  try {
    const product = await createProduct(validated.data);
    revalidateProductCaches([product.id, product.slug ?? ""]);

    return {
      success: true,
      message: `Product "${product.name}" was created successfully.`,
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong while creating the product.",
      submittedData: rawStrings,
    };
  }
}

export async function updateProductAction(
  productId: string,
  prevState: ProductActionState | null,
  formData: FormData
): Promise<ProductActionState> {
  const allowed = await isAdminRequest();
  if (!allowed) {
    return {
      success: false,
      message: "Unauthorized: Admin access is required to update products.",
    };
  }

  const { rawStrings, parsedInput } = readProductFormData(formData);
  const validated = productSchema.safeParse(parsedInput);

  if (!validated.success) {
    return {
      success: false,
      message: "Please fix the highlighted validation errors.",
      fieldErrors: validated.error.flatten().fieldErrors,
      submittedData: rawStrings,
    };
  }

  const existing = await getProductById(productId, { includeInactive: true });
  if (!existing) {
    return {
      success: false,
      message: "Product not found.",
    };
  }

  let updatedSuccessfully = false;
  try {
    const updated = await updateProduct(productId, validated.data);
    if (!updated) {
      return {
        success: false,
        message: "Could not update the product.",
        submittedData: rawStrings,
      };
    }
    revalidateProductCaches([
      productId,
      existing.id,
      existing.slug ?? "",
      updated.id,
      updated.slug ?? "",
    ]);
    updatedSuccessfully = true;
  } catch {
    return {
      success: false,
      message: "Something went wrong while updating the product.",
      submittedData: rawStrings,
    };
  }

  if (updatedSuccessfully) {
    redirect("/admin/products");
  }

  return { success: true, message: "Product updated." };
}

export async function deleteProductAction(
  productId: string
): Promise<ProductActionState> {
  const allowed = await isAdminRequest();
  if (!allowed) {
    return {
      success: false,
      message: "Unauthorized: Admin access is required to delete products.",
    };
  }

  try {
    const existing = await getProductById(productId, { includeInactive: true });
    if (!existing) {
      return {
        success: false,
        message: "Product does not exist or was already deleted.",
      };
    }

    const removed = await deleteProduct(productId);
    if (!removed) {
      return {
        success: false,
        message: "Unable to delete the product.",
      };
    }

    revalidateProductCaches([productId, existing.id, existing.slug ?? ""]);
    return {
      success: true,
      message: `Deleted "${existing.name}" successfully.`,
    };
  } catch {
    return {
      success: false,
      message: "Something went wrong while deleting the product.",
    };
  }
}
