import { createApi } from "@/lib/api";
const api = createApi();
export const absencesRepository = {
  list: () => api.get("/absences/"),
  get: (id) => api.get(`/absences/${id}/`),
  create: (data) => api.post("/absences/", data),
  update: (id, data) => api.put(`/absences/${id}/`, data),
  remove: (id) => api.delete(`/absences/${id}/`),
};
