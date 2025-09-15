const { Product, OrderItem, Review, ViewHistory, Favorite, Order, User, sequelize } = require("../models");

// Lấy sản phẩm tương tự dựa trên category
const getSimilarProducts = async (req, res) => {
  try {
    const { productId } = req.params;
    const { limit = 5 } = req.query;

    // Lấy thông tin sản phẩm hiện tại
    const currentProduct = await Product.findByPk(productId);
    if (!currentProduct) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    // Lấy sản phẩm cùng category (trừ sản phẩm hiện tại)
    const similarProducts = await Product.findAll({
      where: {
        category_id: currentProduct.category_id,
        id: {
          [sequelize.Op.ne]: productId
        }
      },
      limit: parseInt(limit),
      order: [['created_at', 'DESC']]
    });

    res.json({ similarProducts });
  } catch (error) {
    console.error("Error getting similar products:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy thống kê sản phẩm (số khách mua, số bình luận, rating trung bình)
const getProductStats = async (req, res) => {
  try {
    const { productId } = req.params;

    // Kiểm tra sản phẩm có tồn tại không
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    // Đếm số khách mua (số lượng đơn hàng đã giao)
    const totalBuyers = await OrderItem.count({
      include: [
        {
          model: Order,
          as: 'order',
          where: {
            status: 'delivered'
          }
        }
      ],
      where: { product_id: productId }
    });

    // Đếm số bình luận
    const totalReviews = await Review.count({
      where: { product_id: productId }
    });

    // Tính rating trung bình
    const avgRating = await Review.findOne({
      where: { product_id: productId },
      attributes: [
        [sequelize.fn('AVG', sequelize.col('rating')), 'averageRating']
      ],
      raw: true
    });

    // Đếm số lượt xem
    const totalViews = await ViewHistory.count({
      where: { product_id: productId }
    });

    // Đếm số lượt yêu thích
    const totalFavorites = await Favorite.count({
      where: { product_id: productId }
    });

    res.json({
      productId,
      totalBuyers,
      totalReviews,
      averageRating: avgRating ? parseFloat(avgRating.averageRating).toFixed(1) : 0,
      totalViews,
      totalFavorites
    });
  } catch (error) {
    console.error("Error getting product stats:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy danh sách bình luận của sản phẩm
const getProductReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    const { page = 1, limit = 10 } = req.query;

    const offset = (page - 1) * limit;

    const reviews = await Review.findAndCountAll({
      where: { product_id: productId },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'name', 'email']
        }
      ],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      reviews: reviews.rows,
      total: reviews.count,
      page: parseInt(page),
      totalPages: Math.ceil(reviews.count / limit)
    });
  } catch (error) {
    console.error("Error getting product reviews:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Thêm bình luận cho sản phẩm
const addProductReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id;

    // Kiểm tra sản phẩm có tồn tại không
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    // Kiểm tra đã bình luận chưa
    const existingReview = await Review.findOne({
      where: { user_id: userId, product_id: productId }
    });

    if (existingReview) {
      return res.status(400).json({ message: "Bạn đã bình luận sản phẩm này rồi" });
    }

    // Tạo bình luận mới
    const review = await Review.create({
      user_id: userId,
      product_id: productId,
      rating,
      comment
    });

    res.status(201).json({
      message: "Đã thêm bình luận",
      review
    });
  } catch (error) {
    console.error("Error adding product review:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Cập nhật bình luận
const updateProductReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id;

    const review = await Review.findOne({
      where: { user_id: userId, product_id: productId }
    });

    if (!review) {
      return res.status(404).json({ message: "Bình luận không tồn tại" });
    }

    await review.update({ rating, comment });

    res.json({
      message: "Đã cập nhật bình luận",
      review
    });
  } catch (error) {
    console.error("Error updating product review:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Xóa bình luận
const deleteProductReview = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    const review = await Review.findOne({
      where: { user_id: userId, product_id: productId }
    });

    if (!review) {
      return res.status(404).json({ message: "Bình luận không tồn tại" });
    }

    await review.destroy();

    res.json({ message: "Đã xóa bình luận" });
  } catch (error) {
    console.error("Error deleting product review:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  getSimilarProducts,
  getProductStats,
  getProductReviews,
  addProductReview,
  updateProductReview,
  deleteProductReview
};
