import { OrderStatus } from "@/types/order";

export function getOrderStatusBadgeClass(status: OrderStatus): string {
  const styles: Record<OrderStatus, string> = {
    PENDING:
      "bg-amber-50 text-amber-800 border-amber-200 ring-1 ring-inset ring-amber-500/15",
    CONFIRMED:
      "bg-blue-50 text-blue-800 border-blue-200 ring-1 ring-inset ring-blue-500/15",
    SHIPPED:
      "bg-indigo-50 text-indigo-800 border-indigo-200 ring-1 ring-inset ring-indigo-500/15",
    DELIVERED:
      "bg-emerald-50 text-emerald-800 border-emerald-200 ring-1 ring-inset ring-emerald-500/15",
    CANCELLED:
      "bg-red-50 text-red-800 border-red-200 ring-1 ring-inset ring-red-500/15",
  };
  return (
    styles[status] ||
    "bg-slate-100 text-slate-700 border-slate-200 ring-1 ring-inset ring-slate-500/10"
  );
}
