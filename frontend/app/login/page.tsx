"use client";

import { useState } from "react";
import { loginUser } from "@/lib/api";
import { saveToken } from "@/store/authStore";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await loginUser(email, password);
      saveToken(res.access_token);
      router.push("/");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#020617] to-[#0f172a] text-white">

      {/* HEADING */}
      <h1 className="text-4xl font-bold mb-10 text-purple-400">
        CRYPTO TRADING PLATFORM
      </h1>

      {/* LOGIN CARD */}
      <div className="bg-[#0f172a] p-8 rounded-xl shadow-lg w-[350px]">

        <h2 className="text-2xl font-semibold mb-6 text-center">
          Login
        </h2>

        <input
          className="w-full p-2 mb-4 rounded bg-gray-800 border border-gray-700"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full p-2 mb-4 rounded bg-gray-800 border border-gray-700"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full p-2 bg-purple-500 hover:bg-purple-600 rounded transition"
        >
          Login
        </button>

        {/* REGISTER LINK */}
        <p className="mt-4 text-center text-sm">
          New user?{" "}
          <span
            className="text-purple-400 cursor-pointer"
            onClick={() => router.push("/register")}
          >
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}