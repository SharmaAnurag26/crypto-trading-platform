"use client";

import OrderHistory from "@/components/OrderHistory";

export default function OrdersPage() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Orders</h1>
      <OrderHistory />
    </div>
  );
}