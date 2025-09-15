const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const OrderItem = sequelize.define("OrderItem", {
  order_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    references: {
      model: 'orders',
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
    allowNull: false 
  },
  price: { 
    type: DataTypes.DECIMAL(10, 2), 
    allowNull: false 
  }
}, {
  tableName: "order_items",
  timestamps: false
});

// Define associations
OrderItem.associate = (models) => {
  OrderItem.belongsTo(models.Order, {
    foreignKey: 'order_id',
    as: 'order'
  });
  
  OrderItem.belongsTo(models.Product, {
    foreignKey: 'product_id',
    as: 'product'
  });
};

module.exports = OrderItem;
