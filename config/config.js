// require("dotenv").config();

module.exports = {
  // "development": {
  //   "
  //   "connectionString": "postgres://postgres:31331311@localhost:5432/alleanadb"
  // }
  development: {
    url: process.env.DATABASE_URL,
    username: "postgres",
    password: "31331311",
    database: "alleanadb",
    host: "localhost",
    dialect: "postgres",
    logging: false,
  },
  test: {
    url: process.env.DATABASE_URL,
    dialect: "postgres",
    logging: false,
  },
  production: {
    url: process.env.DATABASE_URL,
    dialect: "postgres",
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  },
};
