const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  return sequelize.define("CallSession", {
    callerId: { type: DataTypes.INTEGER, allowNull: false },
    receiverId: { type: DataTypes.INTEGER, allowNull: false },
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
