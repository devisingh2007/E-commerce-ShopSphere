import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-helpers";
import { revalidateProductCaches } from "@/lib/cache";
import {
  createOrderForUser,
  listAllOrders,
  listOrdersForUser,
  OrderCreationError,
} from "@/lib/services/order.service";
import { createOrderSchema } from "@/lib/validations/order.schema";

export async function GET(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    if (user.role === "ADMIN") {
      const status =
        new URL(request.url).searchParams.get("status") || undefined;
      const orders = await listAllOrders(status);
      return NextResponse.json({ orders }, { status: 200 });
    }

    const orders = await listOrdersForUser(user.id);
    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Unauthorized: Please log in to place an order." },
      { status: 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Malformed JSON request body" },
      { status: 400 }
    );
  }

  const parsed = createOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please fix the order validation errors.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const { order, touchedProductIds } = await createOrderForUser(
      user.id,
      parsed.data
    );

    revalidateProductCaches(touchedProductIds);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/orders");
    revalidatePath("/admin");
    revalidatePath("/admin/orders");

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    if (error instanceof OrderCreationError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.statusCode }
      );
    }

    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}
