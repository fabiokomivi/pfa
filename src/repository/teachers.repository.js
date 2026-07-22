import { createApi } from "@/lib/api";
const api = createApi();
export const teachersRepository = {
  list: () => api.get("/teachers/"),
  get: (id) => api.get(`/teachers/${id}/`),
  create: (data) => api.post("/teachers/", data),
  update: (id, data) => api.put(`/teachers/${id}/`, data),
  remove: (id) => api.delete(`/teachers/${id}/`),
};
