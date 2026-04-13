"use client";

import { useState } from "react";
import { registerUser } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await registerUser(email, password);
      alert("Registered successfully!");

      // Redirect to login after register
      router.push("/login");

    } catch (err) {
      alert("Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#020617] to-[#0f172a] text-white">

      {/* HEADING */}
      <h1 className="text-4xl font-bold mb-10 text-purple-400">
        CRYPTO TRADING PLATFORM
      </h1>

      {/* REGISTER CARD */}
      <div className="bg-[#0f172a] p-8 rounded-xl shadow-lg w-[350px]">

        <h2 className="text-2xl font-semibold mb-6 text-center">
          Register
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
          onClick={handleRegister}
          className="w-full p-2 bg-green-500 hover:bg-green-600 rounded transition"
        >
          Register
        </button>

        {/* LOGIN LINK */}
        <p className="mt-4 text-center text-sm">
          Already have an account?{" "}
          <span
            className="text-purple-400 cursor-pointer"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}