import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

/* ================= AUTH TOKEN ================= */

export const setAuthToken = (token: string) => {
  API.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};

/* ================= AUTH APIs ================= */

export const loginUser = async (email: string, password: string) => {
  const res = await API.post("/api/auth/login", {
    email,
    password,
  });
  return res.data;
};

export const registerUser = async (email: string, password: string) => {
  const res = await API.post("/api/auth/register", {
    email,
    password,
  });
  return res.data;
};

export default API;