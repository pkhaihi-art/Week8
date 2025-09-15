const express = require("express");
const router = express.Router();
const productStatsController = require("../controllers/productStatsController");
const authMiddleware = require("../middlewares/authMiddleware");

// GET /api/products/:productId/similar - Lấy sản phẩm tương tự (không cần auth)
router.get("/:productId/similar", productStatsController.getSimilarProducts);

// GET /api/products/:productId/stats - Lấy thống kê sản phẩm (không cần auth)
router.get("/:productId/stats", productStatsController.getProductStats);

// GET /api/products/:productId/reviews - Lấy danh sách bình luận (không cần auth)
router.get("/:productId/reviews", productStatsController.getProductReviews);

// POST /api/products/:productId/reviews - Thêm bình luận (cần auth)
router.post("/:productId/reviews", authMiddleware, productStatsController.addProductReview);

// PUT /api/products/:productId/reviews - Cập nhật bình luận (cần auth)
router.put("/:productId/reviews", authMiddleware, productStatsController.updateProductReview);

// DELETE /api/products/:productId/reviews - Xóa bình luận (cần auth)
router.delete("/:productId/reviews", authMiddleware, productStatsController.deleteProductReview);

module.exports = router;
