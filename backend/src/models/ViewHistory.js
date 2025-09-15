const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ViewHistory = sequelize.define("ViewHistory", {
  user_id: { 
    type: DataTypes.INTEGER, 
    allowNull: false,
    references: {
      model: 'users',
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
  viewed_at: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: "view_history",
  timestamps: false,
  indexes: [
    {
      fields: ['user_id', 'viewed_at']
    },
    {
      fields: ['product_id', 'viewed_at']
    }
  ]
});

// Define associations
ViewHistory.associate = (models) => {
  ViewHistory.belongsTo(models.User, {
    foreignKey: 'user_id',
    as: 'user'
  });
  
  ViewHistory.belongsTo(models.Product, {
    foreignKey: 'product_id',
    as: 'product'
  });
};

module.exports = ViewHistory;
