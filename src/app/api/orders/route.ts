import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth-helpers";
import { listAllOrders, listOrdersForUser } from "@/lib/services/order.service";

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
