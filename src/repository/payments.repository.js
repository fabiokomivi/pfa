import { createApi } from "@/lib/api";
const api = createApi();
export const paymentsRepository = {
  list: () => api.get("/payments/"),
  get: (id) => api.get(`/payments/${id}/`),
  create: (data) => api.post("/payments/", data),
  update: (id, data) => api.put(`/payments/${id}/`, data),
  remove: (id) => api.delete(`/payments/${id}/`),
};
