import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import OrderModel, { IOrder } from "@/models/Order";
import "@/models/User";
import { OrderStatus, OrderSummary } from "@/types/order";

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
      price: item.price,
      quantity: item.quantity,
    })),
    total: doc.total,
    status: doc.status,
    shippingAddress: doc.shippingAddress,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : "",
  };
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
