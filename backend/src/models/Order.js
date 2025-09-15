const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Order = sequelize.define("Order", {
  user_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  total_amount: { 
    type: DataTypes.DECIMAL(10, 2), 
    allowNull: false 
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'shipped', 'delivered', 'cancelled'),
    defaultValue: 'pending'
  },
  shipping_address: DataTypes.TEXT,
  payment_method: DataTypes.STRING(50)
}, {
  tableName: "orders",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: "updated_at"
});

// Define associations
Order.associate = (models) => {
  Order.belongsTo(models.User, {
    foreignKey: 'user_id',
    as: 'user'
  });
  
  Order.hasMany(models.OrderItem, {
    foreignKey: 'order_id',
    as: 'orderItems'
  });
};

module.exports = Order;
