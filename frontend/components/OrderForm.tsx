"use client";

import { useState } from "react";
import API from "@/lib/api";
import { getToken } from "@/store/authStore";

export default function OrderForm() {
  const [qty, setQty] = useState(1);

  const placeOrder = async (side: string) => {
    try {
      const token = getToken();

      await API.post(
        "/api/orders",
        {
          symbol: "BTCUSDT",
          side,
          quantity: qty,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order placed");
    } catch (err: any) {
      alert(err.response?.data?.detail || "Error");
    }
  };

  return (
    <div>
      <h3>Order</h3>

      <input
        type="number"
        value={qty}
        onChange={(e) => setQty(Number(e.target.value))}
      />

      <button onClick={() => placeOrder("buy")}>Buy</button>
      <button onClick={() => placeOrder("sell")}>Sell</button>
    </div>
  );
}