const { Favorite, Product, User } = require("../models");

// Thêm sản phẩm vào yêu thích
const addToFavorites = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    // Kiểm tra sản phẩm có tồn tại không
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    // Kiểm tra đã yêu thích chưa
    const existingFavorite = await Favorite.findOne({
      where: { user_id: userId, product_id: productId }
    });

    if (existingFavorite) {
      return res.status(400).json({ message: "Sản phẩm đã có trong danh sách yêu thích" });
    }

    // Thêm vào yêu thích
    const favorite = await Favorite.create({
      user_id: userId,
      product_id: productId
    });

    res.status(201).json({
      message: "Đã thêm vào danh sách yêu thích",
      favorite
    });
  } catch (error) {
    console.error("Error adding to favorites:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Xóa sản phẩm khỏi yêu thích
const removeFromFavorites = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    const favorite = await Favorite.findOne({
      where: { user_id: userId, product_id: productId }
    });

    if (!favorite) {
      return res.status(404).json({ message: "Sản phẩm không có trong danh sách yêu thích" });
    }

    await favorite.destroy();

    res.json({ message: "Đã xóa khỏi danh sách yêu thích" });
  } catch (error) {
    console.error("Error removing from favorites:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy danh sách sản phẩm yêu thích của user
const getFavorites = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10 } = req.query;

    const offset = (page - 1) * limit;

    const favorites = await Favorite.findAndCountAll({
      where: { user_id: userId },
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'title', 'slug', 'price', 'description']
        }
      ],
      order: [['created_at', 'DESC']],
      limit: parseInt(limit),
      offset: parseInt(offset)
    });

    res.json({
      favorites: favorites.rows,
      total: favorites.count,
      page: parseInt(page),
      totalPages: Math.ceil(favorites.count / limit)
    });
  } catch (error) {
    console.error("Error getting favorites:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Kiểm tra sản phẩm có trong yêu thích không
const checkFavorite = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    const favorite = await Favorite.findOne({
      where: { user_id: userId, product_id: productId }
    });

    res.json({ isFavorite: !!favorite });
  } catch (error) {
    console.error("Error checking favorite:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  addToFavorites,
  removeFromFavorites,
  getFavorites,
  checkFavorite
};
