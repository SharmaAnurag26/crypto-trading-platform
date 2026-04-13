"use client";

import { useEffect, useState } from "react";
import API from "@/lib/api";
import { getToken } from "@/store/authStore";

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const token = getToken();

    const res = await API.get("/api/orders", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
      <h3>Order History</h3>

      {orders.map((o: any) => (
        <div key={o._id}>
          {o.side} | {o.quantity} | ${o.price}
        </div>
      ))}
    </div>
  );
}