const { Cart, CartItem, Product, User } = require("../models");

// Lấy giỏ hàng của user
const getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    // Tìm hoặc tạo giỏ hàng cho user
    let cart = await Cart.findOne({
      where: { user_id: userId },
      include: [
        {
          model: CartItem,
          as: 'cartItems',
          include: [
            {
              model: Product,
              as: 'product',
              attributes: ['id', 'title', 'slug', 'price', 'description', 'stock']
            }
          ]
        }
      ]
    });

    if (!cart) {
      // Tạo giỏ hàng mới nếu chưa có
      cart = await Cart.create({ user_id: userId });
      cart.cartItems = [];
    }

    // Tính tổng tiền
    const totalAmount = cart.cartItems.reduce((total, item) => {
      return total + (parseFloat(item.product.price) * item.quantity);
    }, 0);

    res.json({
      cart: {
        id: cart.id,
        totalAmount,
        itemCount: cart.cartItems.length,
        items: cart.cartItems
      }
    });
  } catch (error) {
    console.error("Error getting cart:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Thêm sản phẩm vào giỏ hàng
const addToCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity = 1 } = req.body;
    const userId = req.user.id;

    // Kiểm tra sản phẩm có tồn tại không
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: "Sản phẩm không tồn tại" });
    }

    // Kiểm tra số lượng tồn kho
    if (product.stock < quantity) {
      return res.status(400).json({ 
        message: `Chỉ còn ${product.stock} sản phẩm trong kho` 
      });
    }

    // Tìm hoặc tạo giỏ hàng
    let cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      cart = await Cart.create({ user_id: userId });
    }

    // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
    let cartItem = await CartItem.findOne({
      where: { cart_id: cart.id, product_id: productId }
    });

    if (cartItem) {
      // Cập nhật số lượng
      const newQuantity = cartItem.quantity + quantity;
      if (newQuantity > product.stock) {
        return res.status(400).json({ 
          message: `Không thể thêm. Tổng số lượng sẽ vượt quá tồn kho (${product.stock})` 
        });
      }
      await cartItem.update({ quantity: newQuantity });
    } else {
      // Thêm mới vào giỏ hàng
      cartItem = await CartItem.create({
        cart_id: cart.id,
        product_id: productId,
        quantity
      });
    }

    res.status(201).json({
      message: "Đã thêm vào giỏ hàng",
      cartItem: {
        id: cartItem.id,
        quantity: cartItem.quantity,
        product: product
      }
    });
  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Cập nhật số lượng sản phẩm trong giỏ hàng
const updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;
    const userId = req.user.id;

    if (quantity < 1) {
      return res.status(400).json({ message: "Số lượng phải lớn hơn 0" });
    }

    // Tìm cart item
    const cartItem = await CartItem.findOne({
      where: { id: itemId },
      include: [
        {
          model: Cart,
          as: 'cart',
          where: { user_id: userId }
        },
        {
          model: Product,
          as: 'product'
        }
      ]
    });

    if (!cartItem) {
      return res.status(404).json({ message: "Sản phẩm không có trong giỏ hàng" });
    }

    // Kiểm tra tồn kho
    if (quantity > cartItem.product.stock) {
      return res.status(400).json({ 
        message: `Chỉ còn ${cartItem.product.stock} sản phẩm trong kho` 
      });
    }

    // Cập nhật số lượng
    await cartItem.update({ quantity });

    res.json({
      message: "Đã cập nhật số lượng",
      cartItem: {
        id: cartItem.id,
        quantity: cartItem.quantity,
        product: cartItem.product
      }
    });
  } catch (error) {
    console.error("Error updating cart item:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Xóa sản phẩm khỏi giỏ hàng
const removeFromCart = async (req, res) => {
  try {
    const { itemId } = req.params;
    const userId = req.user.id;

    // Tìm cart item
    const cartItem = await CartItem.findOne({
      where: { id: itemId },
      include: [
        {
          model: Cart,
          as: 'cart',
          where: { user_id: userId }
        }
      ]
    });

    if (!cartItem) {
      return res.status(404).json({ message: "Sản phẩm không có trong giỏ hàng" });
    }

    await cartItem.destroy();

    res.json({ message: "Đã xóa khỏi giỏ hàng" });
  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Xóa toàn bộ giỏ hàng
const clearCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ where: { user_id: userId } });
    if (!cart) {
      return res.status(404).json({ message: "Giỏ hàng trống" });
    }

    await CartItem.destroy({ where: { cart_id: cart.id } });

    res.json({ message: "Đã xóa toàn bộ giỏ hàng" });
  } catch (error) {
    console.error("Error clearing cart:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy số lượng sản phẩm trong giỏ hàng
const getCartCount = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({
      where: { user_id: userId },
      include: [
        {
          model: CartItem,
          as: 'cartItems',
          attributes: ['quantity']
        }
      ]
    });

    const itemCount = cart ? cart.cartItems.reduce((total, item) => total + item.quantity, 0) : 0;

    res.json({ itemCount });
  } catch (error) {
    console.error("Error getting cart count:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  getCartCount
};
