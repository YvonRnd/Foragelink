import api from "./api";

export const fokotanyService = {
  getAll: ()         => api.get("/fokotany").then(r => r.data),
  getById: (id: number) => api.get(`/fokotany/${id}`).then(r => r.data),
  create: (data: any)   => api.post("/fokotany", data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/fokotany/${id}`, data).then(r => r.data),
  delete: (id: number)  => api.delete(`/fokotany/${id}`).then(r => r.data),
};