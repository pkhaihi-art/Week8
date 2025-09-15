require("dotenv").config();
const express = require("express");
const sequelize = require("./config/database");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/product");
const favoriteRoutes = require("./routes/favorite");
const viewHistoryRoutes = require("./routes/viewHistory");
const productStatsRoutes = require("./routes/productStats");
const cartRoutes = require("./routes/cart");

// Import models to initialize associations
require("./models");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/view-history", viewHistoryRoutes);
app.use("/api/products", productStatsRoutes);
app.use("/api/cart", cartRoutes);

const PORT = process.env.PORT || 5000;

sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));
});
