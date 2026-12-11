import { productApi } from "./api";
console.log("baseURL =", productApi.defaults.baseURL);
export const productService = {
  getAll: async (keyword = "") => {
  const response = await productApi.get("/products", {
    params: keyword ? { keyword } : {},
  });
  const data = response.data;
  console.log("Dữ liệu sản phẩm từ API:", data); // tạm để debug
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.content)) return data.content;
  if (Array.isArray(data?.data)) return data.data;
  return [];
},
  getById: async (id) => (await productApi.get(`/products/${id}`)).data,
  create: async (data) => (await productApi.post("/products", data)).data,
  update: async (id, data) => (await productApi.put(`/products/${id}`, data)).data,
  remove: async (id) => productApi.delete(`/products/${id}`),
};
