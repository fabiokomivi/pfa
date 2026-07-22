import axios from "axios";
import { installMockAdapter } from "./mock-adapter.js";

/**
 * Fabrique une instance axios pour chaque hook métier.
 * Un adaptateur mock (en mémoire + localStorage) est branché quand
 * VITE_API_URL n'est pas fournie, pour que l'app tourne sans backend.
 */
export function createApi() {
  const baseURL = import.meta.env.VITE_API_URL;
  const instance = axios.create({
    baseURL,
    headers: { "Content-Type": "application/json" },
    timeout: 15000,
  });

  // Injecte le token JWT à chaque requête si présent
  instance.interceptors.request.use((config) => {
    const token = localStorage.getItem("scolabf_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    if (config.data instanceof FormData) {
      delete config.headers["Content-Type"];
    }
    return config;
  });

  instance.interceptors.response.use(
    (r) => r,
    (err) => {
      if (err.response?.status === 401) {
        localStorage.removeItem("scolabf_token");
        localStorage.removeItem("scolabf_user");
      }
      return Promise.reject(err);
    },
  );

  if (!import.meta.env.VITE_API_URL) installMockAdapter(instance);
  return instance;
}
