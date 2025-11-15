const pool = require("./postgres");

class CreateTable{
    static async createTable() {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS api_key_management (
              api_key_id SERIAL PRIMARY KEY,
              event TEXT NOT NULL,
              is_active BOOLEAN,
              api_key VARCHAR(255) NOT NULL UNIQUE,
              validity INT NOT NULL,
              created_by VARCHAR(255) NOT NULL,
              created_on TIMESTAMP DEFAULT NOW(),
              revoked_on TIMESTAMP
            );
          `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS analytics_events (
            event_id SERIAL PRIMARY KEY,
            event_name TEXT NOT NULL,
            url TEXT NOT NULL,
            referrer TEXT,
            device TEXT,
            ip_address TEXT,
            timestamp TIMESTAMP NOT NULL,
            browser TEXT,
            os TEXT,
            screenSize TEXT,
            created_at TIMESTAMP DEFAULT NOW(),
            user_name TEXT,
            user_id VARCHAR(255)
        );
        `)
    }
}

module.exports= CreateTable;