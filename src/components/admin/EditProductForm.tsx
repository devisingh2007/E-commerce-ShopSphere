"use client";

import { useActionState } from "react";
import {
  ProductActionState,
  updateProductAction,
} from "@/actions/product.actions";
import SubmitButton from "@/components/admin/SubmitButton";
import { Product } from "@/types/product";

export default function EditProductForm({ product }: { product: Product }) {
  const updateWithId = updateProductAction.bind(null, product.id);
  const [state, formAction] = useActionState<
    ProductActionState | null,
    FormData
  >(updateWithId, null);

  function valueFor(key: string, fallback: string) {
    return state?.submittedData?.[key] ?? fallback;
  }

  return (
    <form action={formAction} className="store-card space-y-5 p-6 sm:p-8">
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
            className="input-field"
          />
          {state?.fieldErrors?.price && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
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
            className="input-field"
          />
          {state?.fieldErrors?.stock && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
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
            className="input-field"
          />
          {state?.fieldErrors?.category && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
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
            className="input-field"
          />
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
            className="input-field"
          />
          {state?.fieldErrors?.brand && (
            <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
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
          defaultValue={valueFor("image", product.images[0] || "")}
          className="input-field"
        />
        {state?.fieldErrors?.image && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {state.fieldErrors.image[0]}
          </p>
        )}
      </div>

      <SubmitButton idleText="Update Product" pendingText="Updating..." />
    </form>
  );
}
