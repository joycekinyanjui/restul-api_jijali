import pool from "../config/db.js";

 const createUserTable =async ()=>{
    const queryText= `
    CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR (100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;
try {
    pool.query(queryText);
    console.log("User Table created successfully");
    
} catch (error) {
    console.log("Error creating User Table", error);
}
 }
 export default createUserTable;