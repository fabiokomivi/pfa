import { createApi } from "@/lib/api";
const api = createApi();
export const studentsRepository = {
  list: () => api.get("/students/"),
  get: (id) => api.get(`/students/${id}/`),
  create: (data) => api.post("/students/", data),
  update: (id, data) => api.put(`/students/${id}/`, data),
  remove: (id) => api.delete(`/students/${id}/`),
};
