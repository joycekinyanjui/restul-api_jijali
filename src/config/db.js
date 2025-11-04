import pkg from "pg";
import dotenv from "dotenv";
const { Pool } = pkg;

// Load environment variables
dotenv.config();

console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD:", process.env.DB_PASSWORD ? "Set" : "Missing");

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_DATABASE,
    password: String(process.env.DB_PASSWORD || ''),
    port: process.env.DB_PORT || 5432,
})

pool.on("connect", ()=>{
    console.log("connection pool established with database");

})

export default pool;