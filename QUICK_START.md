# 🚀 Hướng dẫn chạy nhanh

## Bước 1: Chuẩn bị Database
```bash
# Tạo database
mysql -u root -p
CREATE DATABASE ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
exit

# Import dữ liệu
mysql -u root -p ecommerce_db < ecommerce.sql
```

## Bước 2: Cấu hình Backend
```bash
cd backend

# Tạo file .env
echo "DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=ecommerce_db
JWT_SECRET=your_secret_key_here
PORT=5000" > .env

# Cài đặt và chạy
npm install
npm run migrate
npm run dev
```

## Bước 3: Cấu hình Frontend
```bash
cd frontend

# Cài đặt và chạy
npm install
npm run dev
```

## Bước 4: Truy cập ứng dụng
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## Tài khoản test
- Email: `admin@test.com`
- Password: `123456`

## Các lệnh hữu ích
```bash
# Backend
npm run dev          # Chạy server
npm run migrate      # Tạo bảng database

# Frontend  
npm run dev          # Chạy ứng dụng
npm run build        # Build production
```

## Kiểm tra hoạt động
1. Mở http://localhost:5173
2. Đăng nhập với tài khoản admin
3. Xem danh sách sản phẩm
4. Click vào sản phẩm để xem chi tiết
5. Thử thêm sản phẩm vào yêu thích
6. Kiểm tra trang "Yêu thích" và "Lịch sử xem"

## Xử lý lỗi thường gặp
- **Lỗi kết nối DB**: Kiểm tra MySQL đang chạy và thông tin trong .env
- **Lỗi CORS**: Đảm bảo backend chạy trên port 5000
- **Lỗi 404**: Kiểm tra routes và API endpoints
