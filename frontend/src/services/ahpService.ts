import api from "./api";

export const ahpService = {
  getAll: () => api.get("/ahp").then(r => r.data),
};