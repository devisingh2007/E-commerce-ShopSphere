import { revalidatePath, revalidateTag } from "next/cache";

export const PRODUCTS_CACHE_TAG = "products";

export function revalidateProductCaches(productId?: string) {
  revalidateTag(PRODUCTS_CACHE_TAG, "max");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/categories");
  revalidatePath("/admin");
  revalidatePath("/admin/products");

  if (productId) {
    revalidatePath(`/products/${productId}`);
    revalidatePath(`/admin/products/${productId}/edit`);
  }
}
