import { createApi } from "@/lib/api";
const api = createApi();
export const classesRepository = {
  list: () => api.get("/classes/"),
  get: (id) => api.get(`/classes/${id}/`),
  create: (data) => api.post("/classes/", data),
  update: (id, data) => api.put(`/classes/${id}/`, data),
  remove: (id) => api.delete(`/classes/${id}/`),
};
