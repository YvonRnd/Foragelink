import api from "./api";

export const statutService = {
  getAll: () => api.get("/statuts").then(r => r.data),
};