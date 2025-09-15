const sequelize = require("../config/database");

// Import all models
const User = require("./User");
const Product = require("./Product");
const Favorite = require("./Favorite");
const ViewHistory = require("./ViewHistory");
const Order = require("./Order");
const OrderItem = require("./OrderItem");
const Review = require("./Review");
const PasswordToken = require("./PasswordToken");
const Cart = require("./Cart");
const CartItem = require("./CartItem");

// Define all models
const models = {
  User,
  Product,
  Favorite,
  ViewHistory,
  Order,
  OrderItem,
  Review,
  PasswordToken,
  Cart,
  CartItem
};

// Initialize associations
Object.keys(models).forEach(modelName => {
  if (models[modelName].associate) {
    models[modelName].associate(models);
  }
});

module.exports = {
  sequelize,
  ...models
};
