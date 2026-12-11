-- ============================================================
-- Dữ liệu mẫu cho product_db (MySQL) - Lab 03, đề tài quản lý bán hàng
-- Chạy SAU KHI Product Service đã khởi động ít nhất 1 lần (để Hibernate tạo bảng)
-- ============================================================

USE product_db;
SET NAMES utf8mb4;

-- 1. Loại sản phẩm (categories)
INSERT IGNORE INTO categories (name, description) VALUES
('Laptop', 'Máy tính xách tay'),
('Điện thoại', 'Điện thoại thông minh'),
('Tai nghe', 'Tai nghe có dây và không dây'),
('Chuột & bàn phím', 'Thiết bị nhập liệu'),
('Màn hình', 'Màn hình máy tính');

-- 2. Thương hiệu (brands)
INSERT IGNORE INTO brands (name, description) VALUES
('Dell', 'Thương hiệu máy tính Mỹ'),
('Apple', 'Thương hiệu công nghệ Mỹ'),
('Asus', 'Thương hiệu máy tính Đài Loan'),
('Samsung', 'Thương hiệu điện tử Hàn Quốc'),
('Sony', 'Thương hiệu điện tử Nhật Bản'),
('Logitech', 'Thiết bị ngoại vi');

-- 3. Sản phẩm (products)
-- category_id và brand_id được lấy theo tên bằng subquery, không phụ thuộc id cụ thể
INSERT INTO products (name, description, price, quantity, active, category_id, brand_id) VALUES
('Laptop Dell Inspiron 15', 'Intel Core i5, 16GB RAM, SSD 512GB', 15990000, 10, 1,
  (SELECT id FROM categories WHERE name = 'Laptop'), (SELECT id FROM brands WHERE name = 'Dell')),
('MacBook Air M2 13 inch', 'Chip M2, 8GB RAM, SSD 256GB', 26990000, 5, 1,
  (SELECT id FROM categories WHERE name = 'Laptop'), (SELECT id FROM brands WHERE name = 'Apple')),
('Laptop Asus Vivobook 15', 'AMD Ryzen 5, 8GB RAM, SSD 512GB', 12490000, 8, 1,
  (SELECT id FROM categories WHERE name = 'Laptop'), (SELECT id FROM brands WHERE name = 'Asus')),
('iPhone 15 128GB', 'Màn hình 6.1 inch, camera 48MP', 19990000, 12, 1,
  (SELECT id FROM categories WHERE name = 'Điện thoại'), (SELECT id FROM brands WHERE name = 'Apple')),
('Samsung Galaxy S24', 'Màn hình 6.2 inch, Snapdragon 8 Gen 3', 17990000, 15, 1,
  (SELECT id FROM categories WHERE name = 'Điện thoại'), (SELECT id FROM brands WHERE name = 'Samsung')),
('Tai nghe Sony WH-1000XM5', 'Chống ồn chủ động, pin 30 giờ', 7990000, 20, 1,
  (SELECT id FROM categories WHERE name = 'Tai nghe'), (SELECT id FROM brands WHERE name = 'Sony')),
('Chuột Logitech G102', 'Chuột gaming RGB, 6 nút', 590000, 30, 1,
  (SELECT id FROM categories WHERE name = 'Chuột & bàn phím'), (SELECT id FROM brands WHERE name = 'Logitech')),
('Bàn phím Logitech K380', 'Bàn phím Bluetooth, kết nối đa thiết bị', 890000, 25, 1,
  (SELECT id FROM categories WHERE name = 'Chuột & bàn phím'), (SELECT id FROM brands WHERE name = 'Logitech')),
('Màn hình Samsung 27 inch Full HD', 'Tấm nền IPS, 75Hz', 4290000, 7, 1,
  (SELECT id FROM categories WHERE name = 'Màn hình'), (SELECT id FROM brands WHERE name = 'Samsung')),
('Màn hình Dell 24 inch', 'Tấm nền IPS, 60Hz (hết hàng, dùng để demo)', 3590000, 0, 1,
  (SELECT id FROM categories WHERE name = 'Màn hình'), (SELECT id FROM brands WHERE name = 'Dell'));

-- 4. Hình ảnh sản phẩm (product_images) - thay URL bằng link ảnh thật nếu cần
INSERT INTO product_images (product_id, image_url) VALUES
(1, 'https://example.com/images/dell-inspiron-15-1.jpg'),
(1, 'https://example.com/images/dell-inspiron-15-2.jpg'),
(4, 'https://example.com/images/iphone-15-1.jpg'),
(6, 'https://example.com/images/sony-xm5-1.jpg');

-- Kiểm tra kết quả
SELECT COUNT(*) AS so_loai FROM categories;
SELECT COUNT(*) AS so_thuong_hieu FROM brands;
SELECT COUNT(*) AS so_san_pham FROM products;
SELECT id, name, price, quantity FROM products ORDER BY id;
