const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Cart = sequelize.define("Cart", {
  user_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: "carts",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  indexes: [
    {
      unique: true,
      fields: ['user_id']
    }
  ]
});

// Define associations
Cart.associate = (models) => {
  Cart.belongsTo(models.User, {
    foreignKey: 'user_id',
    as: 'user'
  });
  
  Cart.hasMany(models.CartItem, {
    foreignKey: 'cart_id',
    as: 'cartItems'
  });
};

module.exports = Cart;
