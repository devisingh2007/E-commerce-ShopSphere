"use client";

import { useActionState } from "react";
import {
  ProductActionState,
  updateProductAction,
} from "@/actions/product.actions";
import SubmitButton from "@/components/admin/SubmitButton";
import { Product } from "@/types/product";

function getInitialImageInputValue(images: string[]): string {
  const first = images[0] || "";
  return /^https?:\/\//i.test(first) ? first : "";
}

export default function EditProductForm({ product }: { product: Product }) {
  const updateWithId = updateProductAction.bind(null, product.id);
  const [state, formAction] = useActionState<
    ProductActionState | null,
    FormData
  >(updateWithId, null);

  function valueFor(key: string, fallback: string) {
    return state?.submittedData?.[key] ?? fallback;
  }

  function checkedFor(key: string, fallback: boolean) {
    if (state?.submittedData && key in state.submittedData) {
      return state.submittedData[key] === "true";
    }
    return fallback;
  }

  return (
    <form
      action={formAction}
      noValidate
      className="store-card space-y-5 p-6 sm:p-8"
    >
      {state?.message && (
        <div
          role="alert"
          className={`rounded-xl border p-3.5 text-sm font-medium ${
            state.success
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {state.message}
        </div>
      )}

      <div>
        <label
          htmlFor="edit-name"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Product Name *
        </label>
        <input
          id="edit-name"
          name="name"
          type="text"
          defaultValue={valueFor("name", product.name)}
          aria-invalid={Boolean(state?.fieldErrors?.name)}
          aria-describedby={
            state?.fieldErrors?.name ? "edit-name-error" : undefined
          }
          className="input-field"
        />
        {state?.fieldErrors?.name && (
          <p
            id="edit-name-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {state.fieldErrors.name[0]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="edit-description"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Description *
        </label>
        <textarea
          id="edit-description"
          name="description"
          rows={3}
          defaultValue={valueFor("description", product.description)}
          aria-invalid={Boolean(state?.fieldErrors?.description)}
          aria-describedby={
            state?.fieldErrors?.description ? "edit-desc-error" : undefined
          }
          className="input-field"
        />
        {state?.fieldErrors?.description && (
          <p
            id="edit-desc-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {state.fieldErrors.description[0]}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="edit-price"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Price *
          </label>
          <input
            id="edit-price"
            name="price"
            type="number"
            step="0.01"
            defaultValue={valueFor("price", String(product.price))}
            aria-invalid={Boolean(state?.fieldErrors?.price)}
            aria-describedby={
              state?.fieldErrors?.price ? "edit-price-error" : undefined
            }
            className="input-field"
          />
          {state?.fieldErrors?.price && (
            <p
              id="edit-price-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {state.fieldErrors.price[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="edit-stock"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Stock Quantity *
          </label>
          <input
            id="edit-stock"
            name="stock"
            type="number"
            defaultValue={valueFor("stock", String(product.stock))}
            aria-invalid={Boolean(state?.fieldErrors?.stock)}
            aria-describedby={
              state?.fieldErrors?.stock ? "edit-stock-error" : undefined
            }
            className="input-field"
          />
          {state?.fieldErrors?.stock && (
            <p
              id="edit-stock-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {state.fieldErrors.stock[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="edit-category"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Category *
          </label>
          <input
            id="edit-category"
            name="category"
            type="text"
            defaultValue={valueFor("category", product.category)}
            aria-invalid={Boolean(state?.fieldErrors?.category)}
            aria-describedby={
              state?.fieldErrors?.category ? "edit-category-error" : undefined
            }
            className="input-field"
          />
          {state?.fieldErrors?.category && (
            <p
              id="edit-category-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {state.fieldErrors.category[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="edit-subCategory"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Subcategory
          </label>
          <input
            id="edit-subCategory"
            name="subCategory"
            type="text"
            defaultValue={valueFor("subCategory", product.subCategory || "")}
            aria-invalid={Boolean(state?.fieldErrors?.subCategory)}
            aria-describedby={
              state?.fieldErrors?.subCategory
                ? "edit-subCategory-error"
                : undefined
            }
            className="input-field"
          />
          {state?.fieldErrors?.subCategory && (
            <p
              id="edit-subCategory-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {state.fieldErrors.subCategory[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="edit-brand"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Brand *
          </label>
          <input
            id="edit-brand"
            name="brand"
            type="text"
            defaultValue={valueFor("brand", product.brand)}
            aria-invalid={Boolean(state?.fieldErrors?.brand)}
            aria-describedby={
              state?.fieldErrors?.brand ? "edit-brand-error" : undefined
            }
            className="input-field"
          />
          {state?.fieldErrors?.brand && (
            <p
              id="edit-brand-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {state.fieldErrors.brand[0]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="edit-image"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Image URL
        </label>
        <input
          id="edit-image"
          name="image"
          type="url"
          placeholder="Leave empty to use default storefront placeholder"
          defaultValue={valueFor(
            "image",
            getInitialImageInputValue(product.images)
          )}
          aria-invalid={Boolean(state?.fieldErrors?.image)}
          aria-describedby={
            state?.fieldErrors?.image ? "edit-image-error" : undefined
          }
          className="input-field"
        />
        {state?.fieldErrors?.image && (
          <p
            id="edit-image-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {state.fieldErrors.image[0]}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            name="isActive"
            defaultChecked={checkedFor("isActive", product.isActive !== false)}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          Active (visible in store)
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            name="isFeatured"
            defaultChecked={checkedFor("isFeatured", Boolean(product.isFeatured))}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          Featured on homepage
        </label>
      </div>

      <SubmitButton idleText="Update Product" pendingText="Updating..." />
    </form>
  );
}
