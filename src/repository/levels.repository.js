import { createApi } from "@/lib/api";
const api = createApi();
export const levelsRepository = {
  list: () => api.get("/levels/"),
  get: (id) => api.get(`/levels/${id}/`),
  create: (data) => api.post("/levels/", data),
  update: (id, data) => api.put(`/levels/${id}/`, data),
  remove: (id) => api.delete(`/levels/${id}/`),
};
