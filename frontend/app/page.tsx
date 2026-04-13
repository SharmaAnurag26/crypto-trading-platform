"use client";

import { useEffect } from "react";
import { setAuthToken } from "@/lib/api";
import { getToken } from "@/store/authStore";

import PriceTicker from "@/components/PriceTicker";
import OrderForm from "@/components/OrderForm";
import OrderHistory from "@/components/OrderHistory";

export default function Home() {
  useEffect(() => {
    const token = getToken();

    if (!token) {
      window.location.href = "/login";
    } else {
      setAuthToken(token);
    }
  }, []);

  return (
    <div style={{ padding: 40 }}>
      <h1>Crypto Dashboard</h1>

      <PriceTicker />
      <OrderForm />
      <OrderHistory />
    </div>
  );
}