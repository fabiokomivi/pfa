import { createApi } from "@/lib/api";
const api = createApi();
export const subjectsRepository = {
  list: () => api.get("/subjects/"),
  get: (id) => api.get(`/subjects/${id}/`),
  create: (data) => api.post("/subjects/", data),
  update: (id, data) => api.put(`/subjects/${id}/`, data),
  remove: (id) => api.delete(`/subjects/${id}/`),
};
