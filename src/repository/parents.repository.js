import { createApi } from "@/lib/api";
const api = createApi();
export const parentsRepository = {
  list: () => api.get("/parents/"),
  get: (id) => api.get(`/parents/${id}/`),
  create: (data) => api.post("/parents/", data),
  update: (id, data) => api.put(`/parents/${id}/`, data),
  remove: (id) => api.delete(`/parents/${id}/`),
};
