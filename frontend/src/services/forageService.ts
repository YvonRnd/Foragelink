import api from "./api";

export const forageService = {
  getAll: ()         => api.get("/forages").then(r => r.data),
  getById: (id: number) => api.get(`/forages/${id}`).then(r => r.data),
  create: (data: any)   => api.post("/forages", data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/forages/${id}`, data).then(r => r.data),
  delete: (id: number)  => api.delete(`/forages/${id}`).then(r => r.data),
};