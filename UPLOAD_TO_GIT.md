# 🚀 Upload dự án lên Git - Hướng dẫn nhanh

## ⚡ Cách nhanh nhất (Windows)

1. **Chạy script tự động**:
   ```cmd
   setup-git.bat
   ```

2. **Tạo repository trên GitHub**:
   - Vào https://github.com
   - Click "New repository"
   - Đặt tên: `ecommerce-app`
   - Click "Create repository"

3. **Kết nối với GitHub**:
   ```cmd
   git remote add origin https://github.com/YOUR_USERNAME/ecommerce-app.git
   git branch -M main
   git push -u origin main
   ```

## ⚡ Cách nhanh nhất (Mac/Linux)

1. **Chạy script tự động**:
   ```bash
   chmod +x setup-git.sh
   ./setup-git.sh
   ```

2. **Tạo repository trên GitHub**:
   - Vào https://github.com
   - Click "New repository"
   - Đặt tên: `ecommerce-app`
   - Click "Create repository"

3. **Kết nối với GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/ecommerce-app.git
   git branch -M main
   git push -u origin main
   ```

## 📋 Checklist trước khi upload

- [ ] Đã tạo file `.env` từ `env.example`
- [ ] Đã test ứng dụng chạy được
- [ ] Đã cập nhật README.md với thông tin đúng
- [ ] Không có file nhạy cảm trong commit
- [ ] Đã backup dữ liệu quan trọng

## 🔗 Sau khi upload

1. **Chia sẻ link**: `https://github.com/YOUR_USERNAME/ecommerce-app`
2. **Cập nhật README**: Thay `your-username/your-repo` bằng link thật
3. **Tạo Issues**: Để track bugs và feature requests
4. **Setup GitHub Pages**: Nếu muốn deploy frontend

## 🆘 Nếu gặp lỗi

### Lỗi authentication
```bash
# Sử dụng Personal Access Token thay vì password
git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/ecommerce-app.git
```

### Lỗi push bị reject
```bash
# Pull trước khi push
git pull origin main --allow-unrelated-histories
git push origin main
```

### Lỗi file quá lớn
```bash
# Xóa file không cần thiết
git rm --cached large-file.zip
git commit -m "Remove large file"
```

## 📞 Hỗ trợ

- Xem file `GIT_SETUP.md` để biết chi tiết
- Xem file `README.md` để biết cách chạy dự án
- Xem file `QUICK_START.md` để chạy nhanh

**Chúc bạn upload thành công! 🎉**
