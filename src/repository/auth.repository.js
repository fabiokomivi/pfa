import { createApi } from "@/lib/api";

const api = createApi();

export const authRepository = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  me: () => api.get("/auth/me"),
};
