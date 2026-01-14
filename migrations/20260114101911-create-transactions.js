"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Transactions", {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
      },
      reference: {
        type: Sequelize.STRING,
        unique: true,
      },
      externalRef: {
        type: Sequelize.STRING,
      },
      amount: {
        type: Sequelize.DECIMAL(20, 2),
      },
      status: {
        type: Sequelize.ENUM("pending", "successful", "failed"),
        defaultValue: "pending",
      },
      type: {
        type: Sequelize.ENUM("deposit", "withdrawal", "payment"),
      },
      UserId: {
        type: Sequelize.UUID,
        references: {
          model: "Users",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Transactions");
  },
};
