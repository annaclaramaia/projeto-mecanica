const { Pool } = require("pg");

const pool = new Pool({
  user: "neondb_owner",
  host: "ep-wispy-paper-a4m6riz7-pooler.us-east-1.aws.neon.tech",
  database: "neondb",
  password: "npg_2r4ZREJWKzHM",
  port: 5432,

  ssl: {
    rejectUnauthorized: false
  }
  
});

module.exports = pool;
