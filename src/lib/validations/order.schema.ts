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

export const createOrderItemSchema = z.object({
  productId: z.string().trim().min(1, "Product ID is required"),
  quantity: z
    .number({ message: "Quantity must be a valid number" })
    .int("Quantity must be a whole number")
    .min(1, "Quantity must be at least 1")
    .max(99, "Quantity cannot exceed 99 per item"),
  variantName: z.string().trim().max(60).optional(),
});

export const createOrderSchema = z.object({
  items: z
    .array(createOrderItemSchema)
    .min(1, "Your cart must contain at least one item"),
  shippingAddress: z
    .string()
    .trim()
    .min(10, "Shipping address must be at least 10 characters")
    .max(300, "Shipping address cannot exceed 300 characters"),
});

export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
