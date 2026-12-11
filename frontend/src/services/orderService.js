import { orderApi } from "./api";

export const orderService = {
  getAll: async () => (await orderApi.get("/orders")).data,
  getById: async (id) => (await orderApi.get(`/orders/${id}`)).data,
  // Quy trình nghiệp vụ liên Microservices: Order Service gọi Product Service
  create: async (data) => (await orderApi.post("/orders", data)).data,
  update: async (id, data) => (await orderApi.put(`/orders/${id}`, data)).data,
  remove: async (id) => orderApi.delete(`/orders/${id}`),
};
