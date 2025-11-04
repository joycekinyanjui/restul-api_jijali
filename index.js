import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import pool from "./src/config/db.js";
import userRoutes from "./src/routes/userRoutes.js"
import errorHandling from "./src/middlewares/errorHandler.js";
import createUserTable from "./src/data/createUserTable.js";

console.log("DB_USER:", process.env.DB_USER);
console.log("DB_PASSWORD:", process.env.DB_PASSWORD ? "Loaded" : "Missing");

// Load environment variables from .env file
dotenv.config();  

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
//  to parse JSON request bodies
app.use(express.json()); 
app.use(cors()); // to enable CORS

// routes
app.use("/api", userRoutes);
//  create table after starting server

// error handling middleware
app.use(errorHandling);

//  testing postgres
app.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT current_database()");
    res.send(`The current database name is: ${result.rows[0].current_database}`);
  } catch (error) {
    console.error("Database error:", error);
    res.status(500).send("Database connection failed");
  }
});
//  server running
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Test with: http://localhost:${PORT}`);
});

// Keep server alive and handle uncaught errors
process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});
