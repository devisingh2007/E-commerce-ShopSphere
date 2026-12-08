import crypto from "node:crypto";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { buildProductIdentifierFilter } from "@/lib/services/product.service";
import { CreateOrderInput } from "@/lib/validations/order.schema";
import OrderModel, { IOrder } from "@/models/Order";
import ProductModel, { IProduct } from "@/models/Product";
import "@/models/User";
import { OrderStatus, OrderSummary } from "@/types/order";

export class OrderCreationError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = "OrderCreationError";
    this.statusCode = statusCode;
  }
}

interface PopulatedUser {
  _id: mongoose.Types.ObjectId;
  name?: string;
  email?: string;
}

interface PopulatedOrder extends Omit<IOrder, "user"> {
  user: mongoose.Types.ObjectId | PopulatedUser;
}

function isPopulatedUser(
  user: mongoose.Types.ObjectId | PopulatedUser
): user is PopulatedUser {
  return Boolean(user && typeof user === "object" && "email" in user);
}

function serializeOrder(doc: PopulatedOrder): OrderSummary {
  const userObj = isPopulatedUser(doc.user) ? doc.user : null;
  const userId = userObj ? userObj._id.toString() : String(doc.user || "");

  return {
    id: doc._id.toString(),
    orderNumber: doc.orderNumber,
    userId,
    userName: userObj?.name,
    userEmail: userObj?.email,
    items: (doc.items || []).map((item) => ({
      productId: item.product ? item.product.toString() : "",
      name: item.name,
      variantName: item.variantName,
      price: item.price,
      quantity: item.quantity,
    })),
    total: doc.total,
    status: doc.status,
    shippingAddress: doc.shippingAddress,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : "",
  };
}

function generateOrderNumber(): string {
  const timestamp = Date.now().toString().slice(-6);
  const suffix = crypto.randomInt(100, 999);
  return `ORD-${timestamp}${suffix}`;
}

export async function createOrderForUser(
  userId: string,
  input: CreateOrderInput
): Promise<{ order: OrderSummary; touchedProductIds: string[] }> {
  await connectToDatabase();
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw new OrderCreationError("Invalid user account.", 400);
  }

  const resolvedProducts = new Map<string, IProduct>();
  const requestedQtyByProduct = new Map<string, number>();
  const lineItems: {
    canonicalId: string;
    variantName?: string;
    quantity: number;
  }[] = [];

  for (const item of input.items) {
    const filter = buildProductIdentifierFilter(item.productId);
    if (!filter) {
      throw new OrderCreationError("Invalid product identifier.", 400);
    }

    const doc = await ProductModel.findOne({
      ...filter,
      isActive: true,
    }).lean<IProduct | null>();

    if (!doc) {
      throw new OrderCreationError(
        "One or more products in your cart are no longer available.",
        404
      );
    }

    const canonicalId = doc._id.toString();
    resolvedProducts.set(canonicalId, doc);
    requestedQtyByProduct.set(
      canonicalId,
      (requestedQtyByProduct.get(canonicalId) ?? 0) + item.quantity
    );
    lineItems.push({
      canonicalId,
      variantName: item.variantName?.trim() || undefined,
      quantity: item.quantity,
    });
  }

  for (const [canonicalId, totalQty] of requestedQtyByProduct.entries()) {
    const product = resolvedProducts.get(canonicalId)!;
    if (product.stock < totalQty) {
      throw new OrderCreationError(
        product.stock <= 0
          ? `"${product.name}" is out of stock.`
          : `Only ${product.stock} unit(s) of "${product.name}" available.`,
        409
      );
    }
  }

  const decremented: { id: string; qty: number }[] = [];
  const touchedProductIds: string[] = [];

  async function rollbackStock() {
    for (const entry of decremented) {
      await ProductModel.findByIdAndUpdate(entry.id, {
        $inc: { stock: entry.qty },
      });
    }
  }

  try {
    for (const [canonicalId, totalQty] of requestedQtyByProduct.entries()) {
      const product = resolvedProducts.get(canonicalId)!;
      const updated = await ProductModel.findOneAndUpdate(
        {
          _id: canonicalId,
          isActive: true,
          stock: { $gte: totalQty },
        },
        { $inc: { stock: -totalQty } },
        { returnDocument: "after" }
      ).lean<IProduct | null>();

      if (!updated) {
        await rollbackStock();
        throw new OrderCreationError(
          `Insufficient stock for "${product.name}".`,
          409
        );
      }

      decremented.push({ id: canonicalId, qty: totalQty });
      touchedProductIds.push(canonicalId);
      if (product.slug) {
        touchedProductIds.push(product.slug);
      }
      if (product.legacyId !== undefined) {
        touchedProductIds.push(String(product.legacyId));
      }
    }

    const orderItems = lineItems.map((entry) => {
      const product = resolvedProducts.get(entry.canonicalId)!;
      return {
        product: product._id,
        name: product.name,
        variantName: entry.variantName,
        price: product.price,
        quantity: entry.quantity,
      };
    });

    const total = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const created = await OrderModel.create({
      orderNumber: generateOrderNumber(),
      user: new mongoose.Types.ObjectId(userId),
      items: orderItems,
      total,
      status: "PENDING",
      shippingAddress: input.shippingAddress,
    });

    const populated = await OrderModel.findById(created._id)
      .populate("user", "name email")
      .lean<PopulatedOrder | null>();

    if (!populated) {
      throw new OrderCreationError("Failed to load created order.", 500);
    }

    return {
      order: serializeOrder(populated),
      touchedProductIds,
    };
  } catch (error) {
    if (!(error instanceof OrderCreationError)) {
      await rollbackStock();
    }
    throw error;
  }
}

export async function listOrdersForUser(userId: string): Promise<OrderSummary[]> {
  await connectToDatabase();
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    return [];
  }

  const docs = await OrderModel.find({ user: userId })
    .sort({ createdAt: -1 })
    .lean<PopulatedOrder[]>();

  return docs.map(serializeOrder);
}

export async function listAllOrders(
  statusFilter?: string
): Promise<OrderSummary[]> {
  await connectToDatabase();
  const query: Record<string, unknown> = {};
  if (statusFilter && statusFilter !== "ALL") {
    query.status = statusFilter;
  }

  const docs = await OrderModel.find(query)
    .populate("user", "name email")
    .sort({ createdAt: -1 })
    .lean<PopulatedOrder[]>();

  return docs.map(serializeOrder);
}

export async function getOrderById(
  orderId: string
): Promise<OrderSummary | null> {
  await connectToDatabase();
  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    return null;
  }

  const doc = await OrderModel.findById(orderId)
    .populate("user", "name email")
    .lean<PopulatedOrder | null>();

  return doc ? serializeOrder(doc) : null;
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus
): Promise<OrderSummary | null> {
  await connectToDatabase();
  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    return null;
  }

  const updated = await OrderModel.findByIdAndUpdate(
    orderId,
    { $set: { status } },
    { returnDocument: "after", runValidators: true }
  )
    .populate("user", "name email")
    .lean<PopulatedOrder | null>();

  return updated ? serializeOrder(updated) : null;
}
