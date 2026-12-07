const { Pool } = require("pg"); // import pool(manages multiple reusable database connections instead of opening/closing a new one for every request) from pg

const pool = new Pool({
    connectionString: process.env.DATABASE_URL, // db come from .env
});

pool.on("error", (err) => {
    console.error("Unexpected database error:", err);
});

module.exports = pool; // make it a singleton
