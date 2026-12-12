import axios from "axios";

const BASE_URL = (
  import.meta.env.VITE_BACKEND_URI || "http://localhost:3002"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: `${BASE_URL}/api/auth`,
  withCredentials: true,
});

export default api;
