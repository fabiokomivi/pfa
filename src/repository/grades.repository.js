import { createApi } from "@/lib/api";
const api = createApi();
export const gradesRepository = {
  list: () => api.get("/grades/"),
  get: (id) => api.get(`/grades/${id}/`),
  create: (data) => api.post("/grades/", data),
  update: (id, data) => api.put(`/grades/${id}`, data),
  remove: (id) => api.delete(`/grades/${id}/`),
};
