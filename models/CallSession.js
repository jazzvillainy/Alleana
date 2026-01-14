const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("CallSession", {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    callerId: { type: DataTypes.UUID, allowNull: false },
    receiverId: { type: DataTypes.UUID, allowNull: false },
    status: {
      type: DataTypes.ENUM(
        "initiated",
        "ringing",
        "connected",
        "missed",
        "ended"
      ),
      defaultValue: "initiated",
    },
    startedAt: { type: DataTypes.DATE },
    endedAt: { type: DataTypes.DATE },
  });
};
