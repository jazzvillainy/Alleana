const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("Transaction", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    reference: { type: DataTypes.STRING, unique: true },
    externalRef: { type: DataTypes.STRING }, // OnePipe request_ref
    amount: { type: DataTypes.DECIMAL(20, 2) },
    status: {
      type: DataTypes.ENUM("pending", "successful", "failed"),
      defaultValue: "pending",
    },
    type: { type: DataTypes.ENUM("deposit", "withdrawal", "payment") },
  });
};
