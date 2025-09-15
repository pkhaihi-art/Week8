const express = require("express");
const router = express.Router();
const cartController = require("../controllers/cartController");
const authMiddleware = require("../middlewares/authMiddleware");

// Tất cả routes đều cần xác thực
router.use(authMiddleware);

// GET /api/cart - Lấy giỏ hàng
router.get("/", cartController.getCart);

// GET /api/cart/count - Lấy số lượng sản phẩm trong giỏ hàng
router.get("/count", cartController.getCartCount);

// POST /api/cart/add/:productId - Thêm sản phẩm vào giỏ hàng
router.post("/add/:productId", cartController.addToCart);

// PUT /api/cart/items/:itemId - Cập nhật số lượng sản phẩm
router.put("/items/:itemId", cartController.updateCartItem);

// DELETE /api/cart/items/:itemId - Xóa sản phẩm khỏi giỏ hàng
router.delete("/items/:itemId", cartController.removeFromCart);

// DELETE /api/cart/clear - Xóa toàn bộ giỏ hàng
router.delete("/clear", cartController.clearCart);

module.exports = router;
