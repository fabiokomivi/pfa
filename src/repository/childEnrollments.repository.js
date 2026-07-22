import { createApi } from "@/lib/api";
const api = createApi();
export const childEnrollmentsRepository = {
  list: () => api.get("/childEnrollments"),
  get: (id) => api.get(`/childEnrollments/${id}`),
  create: (data) => api.post("/childEnrollments", data),
  update: (id, data) => api.put(`/childEnrollments/${id}`, data),
  remove: (id) => api.delete(`/childEnrollments/${id}`),
};
