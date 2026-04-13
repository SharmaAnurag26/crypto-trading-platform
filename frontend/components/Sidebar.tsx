"use client";

import { LayoutDashboard, Wallet, ListOrdered } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 h-screen bg-[#020617] border-r border-gray-800 p-6 flex flex-col">

      {/* Logo */}
      <h2 className="text-2xl font-bold text-purple-400 mb-10">
        CryptoX
      </h2>

      {/* Menu */}
      <nav className="space-y-4">

        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#0f172a] cursor-pointer transition">
          <LayoutDashboard size={18} />
          Dashboard
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#0f172a] cursor-pointer transition">
          <Wallet size={18} />
          Portfolio
        </div>

        <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#0f172a] cursor-pointer transition">
          <ListOrdered size={18} />
          Orders
        </div>

      </nav>

      {/* Footer */}
      <div className="mt-auto text-sm text-gray-500">
        ⚡ Real-time Trading
      </div>
    </div>
  );
}