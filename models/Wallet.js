const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("Wallet", {
    balance: { type: DataTypes.DECIMAL(20, 2), defaultValue: 0.0 },
    currency: { type: DataTypes.STRING, defaultValue: "NGN" },
  });
};
