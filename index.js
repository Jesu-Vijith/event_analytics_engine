const CreateTable= require("./event_analytics_engine/db/create_table");

const pool = require("./event_analytics_engine/db/postgres");

async function testConnection() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Connected to PostgreSQL:", result.rows[0]);
  } catch (err) {
    console.error("Postgres connection error:", err);
  }
}

testConnection();
CreateTable.createTable()