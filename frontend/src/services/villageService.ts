import api from "./api";

export const villageService = {
  getAll: ()         => api.get("/villages").then(r => r.data),
  getById: (id: number) => api.get(`/villages/${id}`).then(r => r.data),
  create: (data: any)   => api.post("/villages", data).then(r => r.data),
  update: (id: number, data: any) => api.put(`/villages/${id}`, data).then(r => r.data),
  delete: (id: number)  => api.delete(`/villages/${id}`).then(r => r.data),
};