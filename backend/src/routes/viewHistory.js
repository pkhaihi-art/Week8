const express = require("express");
const router = express.Router();
const viewHistoryController = require("../controllers/viewHistoryController");
const authMiddleware = require("../middlewares/authMiddleware");

// Tất cả routes đều cần xác thực
router.use(authMiddleware);

// GET /api/view-history - Lấy lịch sử xem sản phẩm
router.get("/", viewHistoryController.getViewHistory);

// POST /api/view-history/:productId - Thêm sản phẩm vào lịch sử xem
router.post("/:productId", viewHistoryController.addToViewHistory);

// DELETE /api/view-history - Xóa toàn bộ lịch sử xem
router.delete("/", viewHistoryController.clearViewHistory);

// DELETE /api/view-history/:productId - Xóa một sản phẩm khỏi lịch sử xem
router.delete("/:productId", viewHistoryController.removeFromViewHistory);

module.exports = router;
