import { revalidatePath, revalidateTag } from "next/cache";

export const PRODUCTS_CACHE_TAG = "products";

export function revalidateProductCaches(identifiers?: string | string[]) {
  revalidateTag(PRODUCTS_CACHE_TAG, "max");
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/categories");
  revalidatePath("/admin");
  revalidatePath("/admin/products");

  const ids = Array.isArray(identifiers)
    ? identifiers
    : identifiers
    ? [identifiers]
    : [];

  for (const id of new Set(ids.filter(Boolean))) {
    revalidatePath(`/products/${id}`);
    revalidatePath(`/admin/products/${id}/edit`);
  }
}
