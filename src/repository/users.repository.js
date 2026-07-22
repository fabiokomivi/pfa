import { createApi } from "@/lib/api";
const api = createApi();
export const usersRepository = {
  list: () => api.get("/users/"),
  get: (id) => api.get(`/users/${id}/`),
  create: (data) => api.post("/users/", data),
  update: (id, data) => api.put(`/users/${id}/`, data),
  remove: (id) => api.delete(`/users/${id}/`),
};
