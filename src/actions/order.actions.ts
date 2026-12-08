"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth-helpers";
import { updateOrderStatus } from "@/lib/services/order.service";
import { updateOrderStatusSchema } from "@/lib/validations/order.schema";

export interface OrderActionState {
  success: boolean;
  message: string;
}

export async function updateOrderStatusAction(
  orderId: string,
  prevState: OrderActionState | null,
  formData: FormData
): Promise<OrderActionState> {
  const user = await getCurrentUser();
  if (!user) {
    return {
      success: false,
      message: "Unauthorized: Please log in first.",
    };
  }
  if (user.role !== "ADMIN") {
    return {
      success: false,
      message: "Forbidden: Only admins can update order statuses.",
    };
  }

  const rawStatus = formData.get("status")?.toString() || "";
  const parsed = updateOrderStatusSchema.safeParse({ status: rawStatus });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please select a valid order status.",
    };
  }

  try {
    const updated = await updateOrderStatus(orderId, parsed.data.status);
    if (!updated) {
      return {
        success: false,
        message: "Order not found.",
      };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath("/dashboard/orders");
    revalidatePath(`/dashboard/orders/${orderId}`);

    return {
      success: true,
      message: `Order ${updated.orderNumber} updated to ${updated.status}.`,
    };
  } catch {
    return {
      success: false,
      message: "Could not update order status.",
    };
  }
}
