# Quản lý bán hàng - Microservices (Lab 03)

## Cấu trúc
- `backend/product-service` (MySQL, port 8081): loại sản phẩm, thương hiệu, sản phẩm, hình ảnh sản phẩm
- `backend/order-service` (SQL Server, port 8082): đơn hàng, chi tiết đơn. Gọi Product Service bằng RestClient để lấy giá, tên và kiểm tra tồn kho
- `frontend`: ReactJS (Vite), gồm giao diện Client (`/`, `/products`, `/order-success`) và Admin (`/admin/...`)

## Chạy dự án
1. Tạo database `product_db` (MySQL) và `order_db` (SQL Server)
2. Tạo file `.env` trong `backend/product-service` và `backend/order-service` (không đưa lên GitHub), ví dụ:
   - `MYSQL_PASSWORD=...` (product-service)
   - `SQLSERVER_PASSWORD=...` (order-service)
3. Khởi động backend: `mvn spring-boot:run` trong từng service
4. Khởi động frontend:
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```
5. Mở http://localhost:5173 (Client) và http://localhost:5173/admin (Admin)

## API chính
| Service | Method | Đường dẫn | Ghi chú |
|---|---|---|---|
| Product | GET/POST | `/api/products` | `GET ?keyword=` để tìm kiếm |
| Product | GET/PUT/DELETE | `/api/products/{id}` | Dùng `ProductRequest` / `ProductResponse` |
| Product | CRUD | `/api/categories`, `/api/brands` | Dùng DTO riêng cho từng loại |
| Order | GET/POST | `/api/orders` | POST: tạo đơn, gọi Product Service để lấy giá |
| Order | GET/PUT/DELETE | `/api/orders/{id}` | PUT: cập nhật trạng thái và địa chỉ |

## Xử lý lỗi giữa các Microservices
| Tình huống | HTTP Status |
|---|---|
| Không tìm thấy sản phẩm | 404 |
| Dữ liệu không hợp lệ (Validation) | 400 |
| Không đủ tồn kho | 400 |
| Product Service chưa khởi động | 503 |
| Product Service trả về lỗi không mong đợi | 502 |

## Tiến độ Lab 03
- [x] Câu A: DTO, Validation, Exception Handling cho Product Service và Order Service
- [x] Câu B: Giao tiếp đồng bộ bằng RestClient (ProductClient), xử lý lỗi 404/502/503
- [x] Câu C: Quy trình tạo đơn hàng liên Microservices
- [x] Câu D: Frontend ReactJS kết nối Microservices qua Axios, cấu hình CORS tập trung
- [x] Câu E: CRUD sản phẩm, loại sản phẩm, thương hiệu, đơn hàng và giao diện Admin
