import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:1337";

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
export const rawApi = axios.create({ baseURL: API_BASE }); // for upload or auth endpoints without /api prefix
