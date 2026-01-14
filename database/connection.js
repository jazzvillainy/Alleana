const { Sequelize } = require("sequelize");
const { setupModels } = require("../models");

const sequelize = new Sequelize(
  "postgres://postgres:31331311@localhost:5432/alleanadb",
  {
    logging: false,
  }
);

const models = setupModels(sequelize);

module.exports = { sequelize, models };
