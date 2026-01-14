const express = require("express");
const { authenticate } = require("../middleware/auth");

module.exports = (models) => {
  const router = express.Router();
  const { CallSession } = models;

  /**
   * Initiate Call (Offer)
   */
  router.post("/initiate", authenticate, async (req, res) => {
    const { receiverId } = req.body;

    const session = await CallSession.create({
      callerId: req.user.id,
      receiverId: receiverId,
      status: "initiated",
    });

    res.status(201).json({ sessionId: session.id, status: session.status });
  });

  router.patch("/:id/state", authenticate, async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    const session = await CallSession.findByPk(id);
    if (!session) return res.status(404).json({ error: "Session not found" });

    session.status = status;
    if (status === "connected") session.startedAt = new Date();
    if (status === "ended") session.endedAt = new Date();

    await session.save();
    res.json(session);
  });

  return router;
};
