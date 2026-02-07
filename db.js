import mysql from "mysql2/promise";

// DAPAT MAY 'export' SA UNAHAN NITO:
export const db = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "YOUR_PASSWORD", 
  database: "mental_health_db",
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

console.log("✅ db.js: Exporting database pool...");