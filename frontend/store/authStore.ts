// store/authStore.ts

/* =========================
   GET TOKEN
========================= */
export const getToken = (): string | null => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }
  return null;
};

/* =========================
   SAVE TOKEN
========================= */
export const saveToken = (token: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("token", token);
  }
};

/* =========================
   REMOVE TOKEN (LOGOUT)
========================= */
export const removeToken = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
  }
};