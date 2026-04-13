"use client";

import { useEffect } from "react";
import { setAuthToken } from "@/lib/api";
import { getToken } from "@/store/authStore";

import Sidebar from "@/components/Sidebar";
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
    <div className="flex bg-[#020617] text-white min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-6">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">
            BTC/USDT Trading
          </h1>
          <div className="text-sm text-gray-400">
            Live Market
          </div>
        </div>

        {/* PRICE CARD */}
        <div className="bg-[#0f172a] p-5 rounded-xl shadow-lg hover:shadow-purple-500/10 transition">
          <PriceTicker />
        </div>

        {/* GRID */}
        <div className="grid grid-cols-3 gap-4">

          {/* ORDER FORM */}
          <div className="bg-[#0f172a] p-5 rounded-xl shadow-lg hover:shadow-green-500/10 transition">
            <h2 className="mb-3 font-semibold text-green-400">
              Place Order
            </h2>
            <OrderForm />
          </div>

          {/* ORDER HISTORY */}
          <div className="col-span-2 bg-[#0f172a] p-5 rounded-xl shadow-lg hover:shadow-blue-500/10 transition">
            <h2 className="mb-3 font-semibold text-blue-400">
              Order History
            </h2>
            <OrderHistory />
          </div>

        </div>

        {/* PORTFOLIO CARD */}
        <div className="bg-[#0f172a] p-5 rounded-xl shadow-lg flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">
              Portfolio Value
            </h2>
            <p className="text-green-400 text-xl font-bold">
              $10,240
            </p>
          </div>

          <div className="text-sm text-gray-400">
            +2.5% Today
          </div>
        </div>

      </div>
    </div>
  );
}