const express = require("express");
const router = express.Router();
const favoriteController = require("../controllers/favoriteController");
const authMiddleware = require("../middlewares/authMiddleware");

// Tất cả routes đều cần xác thực
router.use(authMiddleware);

// GET /api/favorites - Lấy danh sách sản phẩm yêu thích
router.get("/", favoriteController.getFavorites);

// POST /api/favorites/:productId - Thêm sản phẩm vào yêu thích
router.post("/:productId", favoriteController.addToFavorites);

// DELETE /api/favorites/:productId - Xóa sản phẩm khỏi yêu thích
router.delete("/:productId", favoriteController.removeFromFavorites);

// GET /api/favorites/check/:productId - Kiểm tra sản phẩm có trong yêu thích không
router.get("/check/:productId", favoriteController.checkFavorite);

module.exports = router;
