import axios from "axios";
import { apiBaseUrl } from "./base-url";

const api = axios.create({ baseURL: apiBaseUrl, timeout: 20_000 });
const trustedOrigin = new URL(apiBaseUrl).origin;

api.interceptors.request.use((config) => {
  const url = new URL(config.url || "", config.baseURL || apiBaseUrl);
  if (url.origin !== trustedOrigin) throw new Error("Unsupported API origin");
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token && url.pathname !== "/api/auth/login") config.headers.Authorization = "Bearer " + token;
  }
  return config;
});

export default api;
