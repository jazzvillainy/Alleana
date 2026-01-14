const express = require("express");
const { authenticate } = require("../middleware/auth");
const OnePipeMock = require("../services/OnePipeMock");

module.exports = (models) => {
  const router = express.Router();
  const { User, Wallet, Transaction } = models;

  /**
   * Fund Wallet - Demonstrates OnePipe Integration
   */
  router.post("/wallet/fund", authenticate, async (req, res) => {
    const { amount } = req.body;
    const user = await User.findByPk(req.user.id);

    // 1. Create local pending transaction
    const txRef = `TX-${Date.now()}`;
    const transaction = await Transaction.create({
      UserId: user.id,
      amount,
      reference: txRef,
      type: "deposit",
      status: "pending",
    });

    // 2. Call Mock OnePipe
    try {
      const opResponse = await OnePipeMock.initiatePayment(amount, {
        email: user.email,
      });

      if (opResponse.status === "Successful") {
        // 3. Update Wallet Balance (Atomic operation in real app)
        const wallet = await Wallet.findOne({ where: { UserId: user.id } });
        wallet.balance = parseFloat(wallet.balance) + parseFloat(amount);
        await wallet.save();

        // 4. Update Transaction
        transaction.status = "successful";
        transaction.externalRef = opResponse.data.request_ref;
        await transaction.save();

        return res.json({
          message: "Wallet funded",
          balance: wallet.balance,
          transaction,
        });
      }

      throw new Error("OnePipe declined transaction");
    } catch (error) {
      transaction.status = "failed";
      await transaction.save();
      res.status(400).json({ error: error.message });
    }
  });

  return router;
};
