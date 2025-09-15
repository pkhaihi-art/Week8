const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CartItem = sequelize.define("CartItem", {
  cart_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    references: {
      model: 'carts',
      key: 'id'
    }
  },
  product_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    references: {
      model: 'products',
      key: 'id'
    }
  },
  quantity: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    defaultValue: 1,
    validate: {
      min: 1
    }
  }
}, {
  tableName: "cart_items",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at",
  indexes: [
    {
      unique: true,
      fields: ['cart_id', 'product_id']
    }
  ]
});

// Define associations
CartItem.associate = (models) => {
  CartItem.belongsTo(models.Cart, {
    foreignKey: 'cart_id',
    as: 'cart'
  });
  
  CartItem.belongsTo(models.Product, {
    foreignKey: 'product_id',
    as: 'product'
  });
};

module.exports = CartItem;
