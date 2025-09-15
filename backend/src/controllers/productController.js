const Product = require("../models/Product");
const Fuse = require("fuse.js");
const { Op } = require("sequelize");

/**
 * Tạo sản phẩm mới
 */
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

/**
 * Lấy danh sách sản phẩm
 * - Nếu có q => dùng Fuzzy Search với fuse.js
 * - Nếu không => trả về phân trang từ DB
 */
exports.getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, q, category, minPrice, maxPrice } = req.query;

    // Nếu có tìm kiếm (q), thực hiện Fuzzy Search
    if (q) {
      let products = await Product.findAll({
        attributes: ["id", "title", "description", "price", "category_id", "stock"]
      });

      // Lọc theo category
      if (category) {
        products = products.filter(p => String(p.category_id) === String(category));
      }

      // Lọc theo khoảng giá
      if (minPrice || maxPrice) {
        products = products.filter(p =>
            (!minPrice || p.price >= Number(minPrice)) &&
            (!maxPrice || p.price <= Number(maxPrice))
        );
      }

      // Fuzzy Search
      const fuse = new Fuse(products.map(p => p.toJSON()), {
        keys: ["title", "description"],
        threshold: 0.4,
        distance: 100
      });

      const result = fuse.search(q);
      return res.json(result.map(r => r.item));
    }

    // Nếu không có tìm kiếm → phân trang + lọc
    const where = {};
    if (category) where.category_id = category;
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = Number(minPrice);
      if (maxPrice) where.price[Op.lte] = Number(maxPrice);
    }

    const offset = (page - 1) * limit;
    const products = await Product.findAll({
      where,
      offset: Number(offset),
      limit: Number(limit)
    });

    res.json(products);
  } catch (e) {
    console.error("Lỗi GET /products:", e);
    res.status(500).json({ error: e.message });
  }
};

/**
 * Lấy chi tiết sản phẩm theo ID
 */
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ msg: "Không tìm thấy sản phẩm" });
    res.json(product);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

/**
 * Cập nhật sản phẩm
 */
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ msg: "Không tìm thấy sản phẩm" });

    await product.update(req.body);
    res.json(product);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

/**
 * Xóa sản phẩm
 */
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ msg: "Không tìm thấy sản phẩm" });

    await product.destroy();
    res.json({ msg: "Đã xóa sản phẩm" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
