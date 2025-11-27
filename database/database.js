const { Pool } = require("pg");

const pool = new Pool({
  user: "api_user",
  host: "localhost",
  database: "mecanica",
  password: "1234",
  port: 5432,
});

module.exports = pool;
