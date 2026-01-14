require("dotenv").config();
const express = require("express");



const { sequelize, models } = require("./database/connection");
const authRoutes = require("./routes/auth");
const walletRoutes = require("./routes/wallet");
const callRoutes = require("./routes/calls");

const app = express();
app.use(express.json());

// Register routes
app.use("/api/auth", authRoutes(models));
app.use("/api/wallet", walletRoutes(models));
app.use("/api/calls", callRoutes(models));

// --- INITIALIZATION ---
const start = async () => {
  try {
    await sequelize.authenticate();
    // Use { force: true } only for fresh prototyping to reset DB
    await sequelize.sync({ alter: true });

    app.listen(3000, () => {
      console.log("Social Commerce Prototype Backend running on port 3000");
    });
  } catch (error) {
    console.error("Failed to start server:", error);
  }
};

start();
