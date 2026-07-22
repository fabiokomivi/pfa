import { createApi } from "@/lib/api";
const api = createApi();
export const schoolYearsRepository = {
  list: () => api.get("/school-years/"),
  get: (id) => api.get(`/school-years/${id}/`),
  create: (data) => api.post("/school-years/", data),
  update: (id, data) => api.put(`/school-years/${id}/`, data),
  remove: (id) => api.delete(`/school-years/${id}/`),
};
