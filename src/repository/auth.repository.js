import { createApi } from "@/lib/api";

const api = createApi();

export const authRepository = {
  login: (username, password) => api.post("/auth/login/", { username, password }),
  me: () => api.get("/auth/me/"),
};
