const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Product = sequelize.define("Product", {
  title: { type: DataTypes.STRING, allowNull: false },
  slug: { type: DataTypes.STRING, unique: true },
  description: DataTypes.TEXT,
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  category_id: { type: DataTypes.INTEGER, allowNull: true },
  stock: { type: DataTypes.INTEGER, defaultValue: 0 }
}, {
  tableName: "products",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at"
});

// Define associations
Product.associate = (models) => {
  // Product has many favorites
  Product.hasMany(models.Favorite, {
    foreignKey: 'product_id',
    as: 'favorites'
  });
  
  // Product has many view histories
  Product.hasMany(models.ViewHistory, {
    foreignKey: 'product_id',
    as: 'viewHistories'
  });
  
  // Product has many order items
  Product.hasMany(models.OrderItem, {
    foreignKey: 'product_id',
    as: 'orderItems'
  });
  
  // Product has many reviews
  Product.hasMany(models.Review, {
    foreignKey: 'product_id',
    as: 'reviews'
  });
  
  // Product has many cart items
  Product.hasMany(models.CartItem, {
    foreignKey: 'product_id',
    as: 'cartItems'
  });
};

module.exports = Product;
