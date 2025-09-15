# 📤 Hướng dẫn upload dự án lên Git

## 🚀 Các bước upload dự án lên GitHub

### Bước 1: Tạo repository trên GitHub
1. Đăng nhập vào [GitHub](https://github.com)
2. Click nút **"New"** hoặc **"+"** → **"New repository"**
3. Điền thông tin:
   - **Repository name**: `ecommerce-app` (hoặc tên bạn muốn)
   - **Description**: `E-commerce application with favorites, view history, and product stats`
   - Chọn **Public** hoặc **Private**
   - **KHÔNG** tích "Add a README file" (vì đã có sẵn)
4. Click **"Create repository"**

### Bước 2: Khởi tạo Git trong dự án
```bash
# Di chuyển vào thư mục dự án
cd D:\D\Git\School\CongCuMoi\Person\Week6

# Khởi tạo Git repository
git init

# Thêm tất cả file vào staging
git add .

# Commit lần đầu
git commit -m "Initial commit: E-commerce app with favorites, view history, and product stats"
```

### Bước 3: Kết nối với GitHub repository
```bash
# Thêm remote origin (thay YOUR_USERNAME và YOUR_REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Đặt branch chính là main
git branch -M main

# Push code lên GitHub
git push -u origin main
```

### Bước 4: Cập nhật code sau này
```bash
# Thêm file đã thay đổi
git add .

# Commit với message mô tả
git commit -m "Add new feature: product reviews and ratings"

# Push lên GitHub
git push
```

## 🔧 Cấu hình Git (lần đầu)

### Thiết lập thông tin user
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Thiết lập SSH key (tùy chọn)
```bash
# Tạo SSH key
ssh-keygen -t rsa -b 4096 -C "your.email@example.com"

# Thêm SSH key vào GitHub
# Copy nội dung file ~/.ssh/id_rsa.pub và thêm vào GitHub Settings > SSH Keys
```

## 📝 Các lệnh Git hữu ích

### Kiểm tra trạng thái
```bash
git status                    # Xem file đã thay đổi
git log --oneline            # Xem lịch sử commit
git branch                   # Xem các branch
```

### Quản lý branch
```bash
git checkout -b feature/new-feature    # Tạo branch mới
git checkout main                      # Chuyển về branch main
git merge feature/new-feature          # Merge branch
```

### Undo changes
```bash
git checkout -- filename              # Undo thay đổi file
git reset HEAD filename               # Unstage file
git reset --hard HEAD~1               # Undo commit cuối
```

## 🎯 Best Practices

### Commit messages
- Sử dụng tiếng Anh
- Mô tả rõ ràng thay đổi
- Ví dụ:
  ```
  feat: add product favorites functionality
  fix: resolve authentication bug
  docs: update README with deployment guide
  style: improve UI design
  refactor: optimize database queries
  ```

### File structure
- Không commit file `.env`
- Không commit `node_modules/`
- Không commit file build (`dist/`, `build/`)
- Commit file cấu hình mẫu (`.env.example`)

## 🔗 Liên kết hữu ích

- [GitHub Docs](https://docs.github.com/)
- [Git Tutorial](https://www.atlassian.com/git/tutorials)
- [GitHub Desktop](https://desktop.github.com/) (GUI tool)

## ⚠️ Lưu ý quan trọng

1. **Bảo mật**: Không commit file `.env` chứa thông tin nhạy cảm
2. **Backup**: Luôn có backup trước khi push code quan trọng
3. **Testing**: Test code trước khi commit
4. **Documentation**: Cập nhật README khi thêm tính năng mới

## 🎉 Sau khi upload thành công

1. **Clone repository** trên máy khác:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

2. **Chia sẻ** link repository với người khác

3. **Cập nhật** README.md với link GitHub

4. **Tạo Issues** để track bugs và feature requests

Chúc bạn upload thành công! 🚀
