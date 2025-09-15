-- Xóa database cũ (nếu có) và tạo mới
DROP DATABASE IF EXISTS ecommerce_db;
CREATE DATABASE ecommerce_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ecommerce_db;

-- Bảng Users
DROP TABLE IF EXISTS users;
CREATE TABLE users (
                       id INT AUTO_INCREMENT PRIMARY KEY,
                       email VARCHAR(255) NOT NULL UNIQUE,
                       password_hash VARCHAR(255) NOT NULL,
                       name VARCHAR(100),
                       role ENUM('user', 'admin') DEFAULT 'user',
                       is_verified BOOLEAN DEFAULT FALSE,
                       created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                       updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Tạo user admin mặc định (password: 123456, đã hash sẵn bằng bcrypt salt=10)
INSERT INTO users (email, password_hash, name, role, is_verified)
VALUES ('admin@test.com', '$2b$10$7qWjFy2L/EoH5Cw7unDaJubU51WeqQFQmwrRCl.rboFZXn8PjM5be', 'Administrator', 'admin', 1);

-- Bảng Password Tokens
DROP TABLE IF EXISTS password_tokens;
CREATE TABLE password_tokens (
                                 id INT AUTO_INCREMENT PRIMARY KEY,
                                 user_id INT NOT NULL,
                                 token VARCHAR(255) NOT NULL,
                                 type ENUM('RESET','EMAIL_OTP') DEFAULT 'RESET',
                                 expires_at DATETIME NOT NULL,
                                 used BOOLEAN DEFAULT FALSE,
                                 created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                                 FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Bảng Categories
DROP TABLE IF EXISTS categories;
CREATE TABLE categories (
                            id INT AUTO_INCREMENT PRIMARY KEY,
                            name VARCHAR(100) NOT NULL,
                            slug VARCHAR(100) UNIQUE,
                            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Thêm nhiều dữ liệu mẫu Categories
INSERT INTO categories (name, slug) VALUES
                                        ('Điện thoại', 'dien-thoai'),
                                        ('Laptop', 'laptop'),
                                        ('Phụ kiện', 'phu-kien'),
                                        ('Máy tính bảng', 'may-tinh-bang'),
                                        ('Đồng hồ thông minh', 'dong-ho-thong-minh'),
                                        ('Tivi', 'tivi'),
                                        ('Âm thanh', 'am-thanh'),
                                        ('Máy ảnh', 'may-anh');

-- Bảng Products
DROP TABLE IF EXISTS products;
CREATE TABLE products (
                          id INT AUTO_INCREMENT PRIMARY KEY,
                          title VARCHAR(255) NOT NULL,
                          slug VARCHAR(255) UNIQUE,
                          description TEXT,
                          price DECIMAL(10,2) NOT NULL,
                          category_id INT,
                          stock INT DEFAULT 0,
                          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                          FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Thêm nhiều dữ liệu mẫu Products
INSERT INTO products (title, slug, description, price, category_id, stock) VALUES
                                                                               ('iPhone 14 Pro', 'iphone-14-pro', 'Điện thoại Apple iPhone 14 Pro 128GB', 25000000, 1, 10),
                                                                               ('Samsung Galaxy S23', 'samsung-galaxy-s23', 'Điện thoại Samsung Galaxy S23 256GB', 21000000, 1, 15),
                                                                               ('Xiaomi Redmi Note 12', 'xiaomi-redmi-note-12', 'Điện thoại Xiaomi giá rẻ cấu hình mạnh', 6000000, 1, 30),
                                                                               ('MacBook Air M2', 'macbook-air-m2', 'Laptop Apple MacBook Air chip M2 2022', 30000000, 2, 5),
                                                                               ('Asus ROG Strix G16', 'asus-rog-g16', 'Laptop gaming hiệu năng cao', 35000000, 2, 7),
                                                                               ('Logitech MX Master 3S', 'logitech-mx-master-3s', 'Chuột không dây cao cấp cho dân văn phòng', 2500000, 3, 40),
                                                                               ('iPad Pro 12.9', 'ipad-pro-12-9', 'Máy tính bảng Apple iPad Pro 12.9 inch', 28000000, 4, 12),
                                                                               ('Samsung Galaxy Tab S9', 'samsung-tab-s9', 'Tablet Samsung cao cấp', 22000000, 4, 18),
                                                                               ('Apple Watch Ultra 2', 'apple-watch-ultra-2', 'Đồng hồ thông minh cao cấp của Apple', 23000000, 5, 25),
                                                                               ('Samsung Galaxy Watch 6', 'samsung-watch-6', 'Đồng hồ thông minh Samsung', 8000000, 5, 30),
                                                                               ('Sony Bravia XR 65 inch', 'sony-bravia-xr-65', 'Smart Tivi Sony Bravia XR 65 inch', 35000000, 6, 8),
                                                                               ('LG OLED C3 55 inch', 'lg-oled-c3-55', 'Smart Tivi LG OLED C3 55 inch 4K', 30000000, 6, 6),
                                                                               ('Sony WH-1000XM5', 'sony-wh-1000xm5', 'Tai nghe chống ồn cao cấp Sony', 9000000, 7, 20),
                                                                               ('JBL Flip 6', 'jbl-flip-6', 'Loa bluetooth JBL nhỏ gọn', 3500000, 7, 50),
                                                                               ('Canon EOS R6 Mark II', 'canon-eos-r6-ii', 'Máy ảnh không gương lật full-frame Canon', 55000000, 8, 4),
                                                                               ('Nikon Z50', 'nikon-z50', 'Máy ảnh mirrorless Nikon cho người mới', 22000000, 8, 10);

-- Bảng Favorites (Sản phẩm yêu thích)
DROP TABLE IF EXISTS favorites;
CREATE TABLE favorites (
                           id INT AUTO_INCREMENT PRIMARY KEY,
                           user_id INT NOT NULL,
                           product_id INT NOT NULL,
                           created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                           FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                           FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
                           UNIQUE KEY unique_user_product (user_id, product_id)
);

-- Bảng View History (Lịch sử xem sản phẩm)
DROP TABLE IF EXISTS view_history;
CREATE TABLE view_history (
                              id INT AUTO_INCREMENT PRIMARY KEY,
                              user_id INT NOT NULL,
                              product_id INT NOT NULL,
                              viewed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                              FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                              FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
                              INDEX idx_user_viewed (user_id, viewed_at),
                              INDEX idx_product_viewed (product_id, viewed_at)
);

-- Bảng Orders (Đơn hàng)
DROP TABLE IF EXISTS orders;
CREATE TABLE orders (
                        id INT AUTO_INCREMENT PRIMARY KEY,
                        user_id INT NOT NULL,
                        total_amount DECIMAL(10,2) NOT NULL,
                        status ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
                        shipping_address TEXT,
                        payment_method VARCHAR(50),
                        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Bảng Order Items (Chi tiết đơn hàng)
DROP TABLE IF EXISTS order_items;
CREATE TABLE order_items (
                             id INT AUTO_INCREMENT PRIMARY KEY,
                             order_id INT NOT NULL,
                             product_id INT NOT NULL,
                             quantity INT NOT NULL,
                             price DECIMAL(10,2) NOT NULL,
                             FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
                             FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Bảng Reviews (Đánh giá sản phẩm)
DROP TABLE IF EXISTS reviews;
CREATE TABLE reviews (
                         id INT AUTO_INCREMENT PRIMARY KEY,
                         user_id INT NOT NULL,
                         product_id INT NOT NULL,
                         rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
                         comment TEXT,
                         created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                         updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                         FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                         FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
                         UNIQUE KEY unique_user_product_review (user_id, product_id)
);

-- Thêm dữ liệu mẫu cho testing
INSERT INTO favorites (user_id, product_id) VALUES
(1, 1), (1, 3), (1, 5),
(2, 2), (2, 4), (2, 6);

INSERT INTO view_history (user_id, product_id, viewed_at) VALUES
(1, 1, '2024-01-15 10:00:00'),
(1, 2, '2024-01-15 11:00:00'),
(1, 3, '2024-01-16 09:00:00'),
(1, 1, '2024-01-16 14:00:00'),
(2, 4, '2024-01-15 15:00:00'),
(2, 5, '2024-01-16 10:00:00');

INSERT INTO orders (user_id, total_amount, status, shipping_address, payment_method) VALUES
(1, 25000000, 'delivered', '123 Đường ABC, Quận 1, TP.HCM', 'credit_card'),
(1, 6000000, 'delivered', '123 Đường ABC, Quận 1, TP.HCM', 'bank_transfer'),
(2, 30000000, 'shipped', '456 Đường XYZ, Quận 2, TP.HCM', 'credit_card');

INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
(1, 1, 1, 25000000),
(2, 3, 1, 6000000),
(3, 4, 1, 30000000);

INSERT INTO reviews (user_id, product_id, rating, comment) VALUES
(1, 1, 5, 'Sản phẩm rất tốt, giao hàng nhanh'),
(1, 3, 4, 'Giá cả hợp lý, chất lượng ổn'),
(2, 4, 5, 'Laptop rất mượt, pin lâu'),
(2, 2, 3, 'Sản phẩm ổn nhưng giá hơi cao');

-- Bảng Cart (Giỏ hàng)
DROP TABLE IF EXISTS carts;
CREATE TABLE carts (
                       id INT AUTO_INCREMENT PRIMARY KEY,
                       user_id INT NOT NULL,
                       created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                       updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                       FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                       UNIQUE KEY unique_user_cart (user_id)
);

-- Bảng Cart Items (Chi tiết giỏ hàng)
DROP TABLE IF EXISTS cart_items;
CREATE TABLE cart_items (
                            id INT AUTO_INCREMENT PRIMARY KEY,
                            cart_id INT NOT NULL,
                            product_id INT NOT NULL,
                            quantity INT NOT NULL DEFAULT 1,
                            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                            FOREIGN KEY (cart_id) REFERENCES carts(id) ON DELETE CASCADE,
                            FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
                            UNIQUE KEY unique_cart_product (cart_id, product_id)
);

-- Thêm dữ liệu mẫu cho giỏ hàng
INSERT INTO carts (user_id) VALUES
(1), (2);

INSERT INTO cart_items (cart_id, product_id, quantity) VALUES
(1, 1, 2),  -- User 1 có 2 iPhone 14 Pro
(1, 3, 1),  -- User 1 có 1 Xiaomi Redmi Note 12
(2, 4, 1),  -- User 2 có 1 MacBook Air M2
(2, 6, 3);  -- User 2 có 3 Logitech MX Master 3S