import axios from "axios";

export const productApi = axios.create({
  baseURL: "http://localhost:8081/api",
  timeout: 10000,
});

export const orderApi = axios.create({
  baseURL: "http://localhost:8082/api",
  timeout: 10000,
});

export function getErrorMessage(error, fallback = "Đã có lỗi xảy ra") {
  if (error.response) {
    return error.response.data?.message || fallback;
  }
  if (error.request) {
    return "Không kết nối được server. Kiểm tra các Microservice đã khởi động chưa.";
  }
  return error.message || fallback;
}