"use strict";

const bcrypt = require("bcryptjs");
const { v4: uuidv4 } = require("uuid");

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // Generate UUIDs upfront for referential integrity in bulkInsert
    const user1Id = uuidv4();
    const user2Id = uuidv4();
    const user3Id = uuidv4();

    // Hash passwords
    const hashedPassword = await bcrypt.hash("password123", 10);

    // 1. Create Users with Rivers State (PH) names
    await queryInterface.bulkInsert(
      "Users",
      [
        {
          id: user1Id,
          username: "tamuno_tonye",
          email: "tonye@phcity.com",
          password: hashedPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: user2Id,
          username: "ibim_wike",
          email: "ibim@rivers.gov.ng",
          password: hashedPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: user3Id,
          username: "ene_amadi",
          email: "ene.amadi@garden-city.com",
          password: hashedPassword,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );

    // 2. Create Wallets (linked via User UUIDs)
    await queryInterface.bulkInsert(
      "Wallets",
      [
        {
          id: uuidv4(),
          balance: 50000.0,
          currency: "NGN",
          UserId: user1Id,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: uuidv4(),
          balance: 75000.0,
          currency: "NGN",
          UserId: user2Id,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: uuidv4(),
          balance: 100000.0,
          currency: "NGN",
          UserId: user3Id,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );

    // 3. Create Transactions
    await queryInterface.bulkInsert(
      "Transactions",
      [
        {
          id: uuidv4(),
          reference: "TX-PH-001",
          externalRef: "OP-TRANS-101",
          amount: 10000.0,
          status: "successful",
          type: "deposit",
          UserId: user1Id,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: uuidv4(),
          reference: "TX-PH-002",
          externalRef: "OP-TRANS-102",
          amount: 25000.0,
          status: "successful",
          type: "deposit",
          UserId: user2Id,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: uuidv4(),
          reference: "TX-PH-003",
          externalRef: null,
          amount: 5000.0,
          status: "pending",
          type: "deposit",
          UserId: user3Id,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: uuidv4(),
          reference: "TX-PH-004",
          externalRef: "OP-TRANS-104",
          amount: 15000.0,
          status: "successful",
          type: "payment",
          UserId: user1Id,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );

    // 4. Create Call Sessions (Signaling simulation)
    await queryInterface.bulkInsert(
      "CallSessions",
      [
        {
          id: uuidv4(),
          callerId: user1Id,
          receiverId: user2Id,
          status: "ended",
          startedAt: new Date(Date.now() - 3600000),
          endedAt: new Date(Date.now() - 3000000),
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: uuidv4(),
          callerId: user2Id,
          receiverId: user3Id,
          status: "initiated",
          startedAt: null,
          endedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: uuidv4(),
          callerId: user3Id,
          receiverId: user1Id,
          status: "connected",
          startedAt: new Date(Date.now() - 1800000),
          endedAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    // Teardown in reverse order of creation to respect constraints
    await queryInterface.bulkDelete("CallSessions", null, {});
    await queryInterface.bulkDelete("Transactions", null, {});
    await queryInterface.bulkDelete("Wallets", null, {});
    await queryInterface.bulkDelete("Users", null, {});
  },
};
