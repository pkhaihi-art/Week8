const { ViewHistory, Product, User } = require("../models");

// Thêm sản phẩm vào lịch sử xem
const addToViewHistory = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    // Kiểm tra sản phẩm có tồn tại không
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    // Thêm vào lịch sử xem
    await ViewHistory.create({
      user_id: userId,
      product_id: productId,
      viewed_at: new Date()
    });

    res.status(201).json({ message: "Đã thêm vào lịch sử xem" });
  } catch (error) {
    console.error("Error adding to view history:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy lịch sử xem sản phẩm của user
const getViewHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10 } = req.query;

    const offset = (page - 1) * limit;

    const viewHistory = await ViewHistory.findAndCountAll({
      where: { user_id: userId },
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'title', 'slug', 'price', 'description']
        }
      ],
      order: [['viewed_at', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      viewHistory: viewHistory.rows,
      total: viewHistory.count,
      page: parseInt(page),
      totalPages: Math.ceil(viewHistory.count / limit)
    });
  } catch (error) {
    console.error("Error getting view history:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Xóa lịch sử xem
const clearViewHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    await ViewHistory.destroy({
      where: { user_id: userId }
    });

    res.json({ message: "Đã xóa toàn bộ lịch sử xem" });
  } catch (error) {
    console.error("Error clearing view history:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Xóa một sản phẩm khỏi lịch sử xem
const removeFromViewHistory = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    await ViewHistory.destroy({
      where: { user_id: userId, product_id: productId }
    });

    res.json({ message: "Đã xóa khỏi lịch sử xem" });
  } catch (error) {
    console.error("Error removing from view history:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  addToViewHistory,
  getViewHistory,
  clearViewHistory,
  removeFromViewHistory
};
