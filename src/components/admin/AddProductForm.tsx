"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createProductAction,
  ProductActionState,
} from "@/actions/product.actions";
import {
  ProductFormValues,
  productSchema,
} from "@/lib/validations/product.schema";

export default function AddProductForm() {
  const [serverState, setServerState] = useState<ProductActionState | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      stock: 0,
      category: "",
      subCategory: "",
      brand: "",
      image: "",
      isFeatured: false,
      isActive: true,
    },
  });

  function onSubmit(values: ProductFormValues) {
    const formData = new FormData();
    formData.set("name", values.name);
    formData.set("description", values.description);
    formData.set("price", String(values.price));
    formData.set("stock", String(values.stock));
    formData.set("category", values.category);
    formData.set("subCategory", values.subCategory || "");
    formData.set("brand", values.brand);
    formData.set("image", values.image || "");
    formData.set("isFeatured", String(Boolean(values.isFeatured)));
    formData.set("isActive", String(values.isActive !== false));

    startTransition(async () => {
      const result = await createProductAction(null, formData);
      setServerState(result);
      if (result.success) {
        reset();
      }
    });
  }

  function getError(field: keyof ProductFormValues): string | undefined {
    return errors[field]?.message || serverState?.fieldErrors?.[field]?.[0];
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="store-card space-y-5 p-6 sm:p-8"
    >
      {serverState && (
        <div
          role="alert"
          className={`rounded-xl border p-3.5 text-sm font-medium ${
            serverState.success
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {serverState.message}
        </div>
      )}

      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Product Name *
        </label>
        <input
          id="name"
          type="text"
          aria-invalid={Boolean(getError("name"))}
          aria-describedby={getError("name") ? "name-error" : undefined}
          {...register("name")}
          className="input-field"
        />
        {getError("name") && (
          <p id="name-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {getError("name")}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Description *
        </label>
        <textarea
          id="description"
          rows={3}
          aria-invalid={Boolean(getError("description"))}
          aria-describedby={
            getError("description") ? "description-error" : undefined
          }
          {...register("description")}
          className="input-field"
        />
        {getError("description") && (
          <p
            id="description-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {getError("description")}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="price"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Price *
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            aria-invalid={Boolean(getError("price"))}
            aria-describedby={getError("price") ? "price-error" : undefined}
            {...register("price", { valueAsNumber: true })}
            className="input-field"
          />
          {getError("price") && (
            <p
              id="price-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {getError("price")}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="stock"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Stock Quantity *
          </label>
          <input
            id="stock"
            type="number"
            aria-invalid={Boolean(getError("stock"))}
            aria-describedby={getError("stock") ? "stock-error" : undefined}
            {...register("stock", { valueAsNumber: true })}
            className="input-field"
          />
          {getError("stock") && (
            <p
              id="stock-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {getError("stock")}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="category"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Category *
          </label>
          <input
            id="category"
            type="text"
            placeholder="e.g. Electronics"
            aria-invalid={Boolean(getError("category"))}
            aria-describedby={
              getError("category") ? "category-error" : undefined
            }
            {...register("category")}
            className="input-field"
          />
          {getError("category") && (
            <p
              id="category-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {getError("category")}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="subCategory"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Subcategory
          </label>
          <input
            id="subCategory"
            type="text"
            placeholder="e.g. mobile"
            aria-invalid={Boolean(getError("subCategory"))}
            aria-describedby={
              getError("subCategory") ? "subCategory-error" : undefined
            }
            {...register("subCategory")}
            className="input-field"
          />
          {getError("subCategory") && (
            <p
              id="subCategory-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {getError("subCategory")}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="brand"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Brand *
          </label>
          <input
            id="brand"
            type="text"
            placeholder="e.g. Sony"
            aria-invalid={Boolean(getError("brand"))}
            aria-describedby={getError("brand") ? "brand-error" : undefined}
            {...register("brand")}
            className="input-field"
          />
          {getError("brand") && (
            <p
              id="brand-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {getError("brand")}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="image"
          className="mb-1.5 block text-sm font-semibold text-slate-700"
        >
          Image URL
        </label>
        <input
          id="image"
          type="url"
          placeholder="https://images.unsplash.com/..."
          aria-invalid={Boolean(getError("image"))}
          aria-describedby={getError("image") ? "image-error" : undefined}
          {...register("image")}
          className="input-field"
        />
        {getError("image") && (
          <p
            id="image-error"
            role="alert"
            className="mt-1.5 text-xs font-medium text-red-600"
          >
            {getError("image")}
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            {...register("isActive")}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          Active (visible in store)
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-slate-700">
          <input
            type="checkbox"
            {...register("isFeatured")}
            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
          />
          Featured on homepage
        </label>
      </div>

      <button type="submit" disabled={isPending} className="btn-primary">
        {isPending ? "Creating Product..." : "Create Product"}
      </button>
    </form>
  );
}
