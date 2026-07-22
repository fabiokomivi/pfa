import { createApi } from "@/lib/api";
const api = createApi();
export const enrollmentsRepository = {
  list: () => api.get("/enrollments/"),
  get: (id) => api.get(`/enrollments/${id}/`),
  create: (data) => api.post("/enrollments/", data),
  update: (id, data) => api.put(`/enrollments/${id}/`, data),
  remove: (id) => api.delete(`/enrollments/${id}/`),
};
