"use client";

import { useActionState } from "react";
import {
  OrderActionState,
  updateOrderStatusAction,
} from "@/actions/order.actions";
import SubmitButton from "@/components/admin/SubmitButton";
import { orderStatusValues } from "@/lib/validations/order.schema";
import { OrderStatus } from "@/types/order";

export default function OrderStatusForm({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: OrderStatus;
}) {
  const updateWithId = updateOrderStatusAction.bind(null, orderId);
  const [state, formAction] = useActionState<
    OrderActionState | null,
    FormData
  >(updateWithId, null);

  return (
    <form
      action={formAction}
      className="mt-6 flex flex-wrap items-end gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 p-5"
    >
      <div>
        <label
          htmlFor="order-status"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
        >
          Update Order Status
        </label>
        <select
          id="order-status"
          name="status"
          defaultValue={currentStatus}
          className="input-field w-48 py-2"
        >
          {orderStatusValues.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      <SubmitButton idleText="Save Status" pendingText="Saving..." />

      {state?.message && (
        <p
          role="alert"
          className={`w-full text-sm font-semibold ${
            state.success ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
