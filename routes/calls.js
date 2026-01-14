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

    // In a real app, you'd trigger a WebSocket event to the receiver here
    res.status(201).json({ sessionId: session.id, status: session.status });
  });

  /**
   * Update Call State (Signaling)
   * This acts as the "Signal" to move from ringing -> connected -> ended
   */
  router.patch("/:id/state", authenticate, async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // e.g., 'connected' or 'ended'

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
