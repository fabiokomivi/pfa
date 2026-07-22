import { createApi } from "@/lib/api";
const api = createApi();
export const scheduleRepository = {
  list: () => api.get("/schedule/"),
  get: (id) => api.get(`/schedule/${id}/`),
  create: (data) => api.post("/schedule/", data),
  update: (id, data) => api.put(`/schedule/${id}/`, data),
  remove: (id) => api.delete(`/schedule/${id}/`),
};
