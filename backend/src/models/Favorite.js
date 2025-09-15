const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Favorite = sequelize.define("Favorite", {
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
  }
}, {
  tableName: "favorites",
  timestamps: true,
  createdAt: "created_at",
  updatedAt: false,
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'product_id']
    }
  ]
});

// Define associations
Favorite.associate = (models) => {
  Favorite.belongsTo(models.User, {
    foreignKey: 'user_id',
    as: 'user'
  });
  
  Favorite.belongsTo(models.Product, {
    foreignKey: 'product_id',
    as: 'product'
  });
};

module.exports = Favorite;
