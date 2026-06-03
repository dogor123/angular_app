const sql = require("mssql");
require("dotenv").config();

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    port: parseInt(process.env.DB_PORT),
    database: process.env.DB_DATABASE,
    options: {
        encrypt: false,
        trustServerCertificate: true,
    },
    pool: {
        max: 10,
        min: 0,
        idleTimeoutMillis: 30000,
    },
    requestTimeout: 15000,
    connectionTimeout: 15000,
};

let pool;

const connectDB = async () => {
    try {
        pool = await sql.connect(dbConfig);
        console.log("Conectado a SQL Server");
    } catch (error) {
        console.error("Error conexión DB:", error.message);
    }
};

const getPool = () => pool;

module.exports = { sql, connectDB, getPool };