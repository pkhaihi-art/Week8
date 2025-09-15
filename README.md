# E-commerce Application với các tính năng nâng cao

[![GitHub](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/your-username/your-repo)
[![Node.js](https://img.shields.io/badge/Node.js-16+-green)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-orange)](https://mysql.com/)

## 📋 Tổng quan

Ứng dụng e-commerce được xây dựng với Node.js/Express backend và React frontend, bao gồm các tính năng:

- ✅ **Sản phẩm yêu thích**: Người dùng có thể thêm/xóa sản phẩm vào danh sách yêu thích
- ✅ **Lịch sử xem sản phẩm**: Theo dõi các sản phẩm đã xem
- ✅ **Sản phẩm tương tự**: Gợi ý sản phẩm cùng danh mục
- ✅ **Thống kê sản phẩm**: Đếm số khách mua, bình luận, rating trung bình
- ✅ **Hệ thống đánh giá**: Người dùng có thể đánh giá và bình luận sản phẩm
- ✅ **Giỏ hàng**: Thêm/xóa/cập nhật sản phẩm trong giỏ hàng
- ✅ **Authentication**: Đăng nhập/đăng ký với JWT
- ✅ **Admin Panel**: Quản lý sản phẩm cho admin

## Cấu trúc Database

### Bảng mới được thêm:

1. **favorites** - Sản phẩm yêu thích
2. **view_history** - Lịch sử xem sản phẩm  
3. **orders** - Đơn hàng
4. **order_items** - Chi tiết đơn hàng
5. **reviews** - Đánh giá sản phẩm
6. **carts** - Giỏ hàng
7. **cart_items** - Chi tiết giỏ hàng

## API Endpoints

### Sản phẩm yêu thích
- `GET /api/favorites` - Lấy danh sách yêu thích
- `POST /api/favorites/:productId` - Thêm vào yêu thích
- `DELETE /api/favorites/:productId` - Xóa khỏi yêu thích
- `GET /api/favorites/check/:productId` - Kiểm tra yêu thích

### Lịch sử xem
- `GET /api/view-history` - Lấy lịch sử xem
- `POST /api/view-history/:productId` - Thêm vào lịch sử xem
- `DELETE /api/view-history` - Xóa toàn bộ lịch sử
- `DELETE /api/view-history/:productId` - Xóa một sản phẩm

### Thống kê và sản phẩm tương tự
- `GET /api/products/:productId/similar` - Sản phẩm tương tự
- `GET /api/products/:productId/stats` - Thống kê sản phẩm
- `GET /api/products/:productId/reviews` - Danh sách bình luận
- `POST /api/products/:productId/reviews` - Thêm bình luận
- `PUT /api/products/:productId/reviews` - Cập nhật bình luận
- `DELETE /api/products/:productId/reviews` - Xóa bình luận

### Giỏ hàng
- `GET /api/cart` - Lấy giỏ hàng
- `GET /api/cart/count` - Lấy số lượng sản phẩm trong giỏ hàng
- `POST /api/cart/add/:productId` - Thêm sản phẩm vào giỏ hàng
- `PUT /api/cart/items/:itemId` - Cập nhật số lượng sản phẩm
- `DELETE /api/cart/items/:itemId` - Xóa sản phẩm khỏi giỏ hàng
- `DELETE /api/cart/clear` - Xóa toàn bộ giỏ hàng

## 📥 Tải dự án

```bash
# Clone repository
git clone https://github.com/your-username/your-repo.git
cd your-repo
```

## 🚀 Hướng dẫn cài đặt và chạy

### 📋 Yêu cầu hệ thống
- Node.js (phiên bản 16 trở lên)
- MySQL (phiên bản 8.0 trở lên)
- npm hoặc yarn

### 🗄️ Thiết lập Database

1. **Tạo database MySQL**:
   ```sql
   CREATE DATABASE ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

2. **Import dữ liệu mẫu**:
   ```bash
   mysql -u your_username -p ecommerce_db < ecommerce.sql
   ```

3. **Tạo file cấu hình**:
   Tạo file `backend/.env` với nội dung:
   ```env
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=ecommerce_db
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```

### 🔧 Cài đặt Backend

1. **Di chuyển vào thư mục backend**:
   ```bash
   cd backend
   ```

2. **Cài đặt dependencies**:
   ```bash
   npm install
   ```

3. **Chạy migration (tạo bảng nếu chưa có)**:
   ```bash
   npm run migrate
   ```

4. **Khởi động server**:
   ```bash
   npm run dev
   ```

   Server sẽ chạy tại: `http://localhost:5000`

### 🎨 Cài đặt Frontend

1. **Di chuyển vào thư mục frontend**:
   ```bash
   cd frontend
   ```

2. **Cài đặt dependencies**:
   ```bash
   npm install
   ```

3. **Tạo file cấu hình** (nếu cần):
   Tạo file `frontend/.env` với nội dung:
   ```env
   VITE_API_BASE=http://localhost:5000/api
   ```

4. **Khởi động ứng dụng**:
   ```bash
   npm run dev
   ```

   Ứng dụng sẽ chạy tại: `http://localhost:5173`

### 🔐 Tài khoản mặc định

Sau khi import database, bạn có thể sử dụng tài khoản admin mặc định:
- **Email**: `admin@test.com`
- **Password**: `123456`

### 📱 Cách sử dụng

1. **Truy cập ứng dụng**: Mở trình duyệt và vào `http://localhost:5173`

2. **Đăng nhập**: Sử dụng tài khoản admin hoặc đăng ký tài khoản mới

3. **Khám phá tính năng**:
   - Xem danh sách sản phẩm
   - Click vào sản phẩm để xem chi tiết
   - Thêm sản phẩm vào yêu thích (nút ❤️)
   - Thêm sản phẩm vào giỏ hàng (nút "Thêm vào giỏ")
   - Xem giỏ hàng (icon 🛒 hoặc menu "Giỏ hàng")
   - Đánh giá sản phẩm
   - Xem lịch sử xem sản phẩm
   - Quản lý sản phẩm (nếu là admin)

## Tính năng Frontend

### Trang chủ sản phẩm
- Hiển thị danh sách sản phẩm với thống kê
- Nút yêu thích trên mỗi sản phẩm
- Click vào sản phẩm để xem chi tiết

### Trang chi tiết sản phẩm
- Thông tin đầy đủ về sản phẩm
- Thống kê: số khách mua, rating, lượt xem, yêu thích
- Form đánh giá sản phẩm
- Danh sách bình luận từ khách hàng
- Sản phẩm tương tự

### Trang yêu thích
- Danh sách sản phẩm đã yêu thích
- Xóa sản phẩm khỏi yêu thích
- Phân trang

### Trang lịch sử xem
- Danh sách sản phẩm đã xem với thời gian
- Xóa từng sản phẩm hoặc xóa tất cả
- Phân trang

### Trang giỏ hàng
- Hiển thị chi tiết sản phẩm trong giỏ hàng
- Cập nhật số lượng sản phẩm
- Xóa sản phẩm khỏi giỏ hàng
- Tính tổng tiền
- Nút thanh toán (sẵn sàng tích hợp)

### Cart Icon & Modal
- Icon giỏ hàng với số lượng sản phẩm
- Modal hiển thị nhanh giỏ hàng
- Thao tác nhanh: cập nhật, xóa sản phẩm

## Công nghệ sử dụng

### Backend
- Node.js + Express
- Sequelize ORM
- MySQL Database
- JWT Authentication
- bcrypt (mã hóa mật khẩu)

### Frontend
- React 18
- React Router
- Axios (HTTP client)
- Context API (state management)

## 🛠️ Scripts có sẵn

### Backend
- `npm run dev` - Chạy server ở chế độ development với nodemon
- `npm run migrate` - Chạy migration để tạo/cập nhật database

### Frontend
- `npm run dev` - Chạy ứng dụng React ở chế độ development
- `npm run build` - Build ứng dụng cho production
- `npm run preview` - Preview build production

## 🔧 Xử lý sự cố

### Lỗi kết nối database
- Kiểm tra thông tin trong file `.env`
- Đảm bảo MySQL đang chạy
- Kiểm tra quyền truy cập database

### Lỗi CORS
- Đảm bảo backend đang chạy trên port 5000
- Kiểm tra cấu hình CORS trong server.js

### Lỗi API không hoạt động
- Kiểm tra console browser để xem lỗi
- Kiểm tra Network tab để xem request/response
- Đảm bảo backend đang chạy

## 📝 Lưu ý quan trọng

- ✅ Tất cả API yêu thích và lịch sử xem cần xác thực
- ✅ API thống kê và sản phẩm tương tự không cần xác thực
- ✅ Mỗi user chỉ có thể đánh giá 1 lần cho mỗi sản phẩm
- ✅ Lịch sử xem được tự động thêm khi user click vào sản phẩm
- ✅ Admin có thể thêm sản phẩm mới
- ✅ Tất cả dữ liệu được lưu trong MySQL database

## 🎯 Tính năng nổi bật

1. **Real-time thống kê**: Hiển thị số khách mua, rating, lượt xem ngay trên sản phẩm
2. **UX thân thiện**: Giao diện đẹp, responsive, dễ sử dụng
3. **Bảo mật**: JWT authentication, mã hóa mật khẩu
4. **Performance**: Pagination, lazy loading, optimized queries
5. **Scalable**: Kiến trúc modular, dễ mở rộng

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy kiểm tra:
1. Console logs của browser và server
2. Network requests trong Developer Tools
3. Database connection
4. File cấu hình `.env`

Chúc bạn sử dụng ứng dụng thành công! 🎉
