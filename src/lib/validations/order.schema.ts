import { z } from "zod";

export const orderStatusValues = [
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;

export const updateOrderStatusSchema = z.object({
  status: z.enum(orderStatusValues, {
    message: "Please select a valid order status",
  }),
});

export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
