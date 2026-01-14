module.exports = {
  setupModels: (sequelize) => {
    const User = require("./User")(sequelize);
    const Wallet = require("./Wallet")(sequelize);
    const Transaction = require("./Transaction")(sequelize);
    const CallSession = require("./CallSession")(sequelize);

    // Define relationships
    User.hasOne(Wallet);
    Wallet.belongsTo(User);
    User.hasMany(Transaction);
    Transaction.belongsTo(User);

    return { User, Wallet, Transaction, CallSession };
  },
};
