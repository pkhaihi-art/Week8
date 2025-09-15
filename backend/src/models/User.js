const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password_hash: { type: DataTypes.STRING, allowNull: false },
  name: { type: DataTypes.STRING },
  is_verified: { type: DataTypes.BOOLEAN, defaultValue: false },
  role: {
    type: DataTypes.ENUM("user", "admin"),
    defaultValue: "user"
  },
}, {
  tableName: "users",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at"
});

// Define associations
User.associate = (models) => {
  // User has many favorites
  User.hasMany(models.Favorite, {
    foreignKey: 'user_id',
    as: 'favorites'
  });
  
  // User has many view histories
  User.hasMany(models.ViewHistory, {
    foreignKey: 'user_id',
    as: 'viewHistories'
  });
  
  // User has many orders
  User.hasMany(models.Order, {
    foreignKey: 'user_id',
    as: 'orders'
  });
  
  // User has many reviews
  User.hasMany(models.Review, {
    foreignKey: 'user_id',
    as: 'reviews'
  });
  
  // User has one cart
  User.hasOne(models.Cart, {
    foreignKey: 'user_id',
    as: 'cart'
  });
};

module.exports = User;
