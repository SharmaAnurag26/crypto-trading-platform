"use client";

import { useState } from "react";
import API, { setAuthToken } from "@/lib/api";
import { setToken } from "@/store/authStore";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await API.post("/api/auth/login", {
        email,
        password,
      });

      const token = res.data.access_token;

      setToken(token);
      setAuthToken(token);

      window.location.href = "/";
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <br />

      <button onClick={login}>Login</button>

      <br /><br />

      <a href="/register">New user? Register here</a>
    </div>
  );
}