import express from "express";
import { db } from "./db.js";

const app = express();

// 1. Root Route (Para sa http://localhost:3000/)
app.get("/", (req, res) => {
  res.send("<h1>API is working!</h1><p>Punta ka sa <a href='/test-db'>/test-db</a> para sa database check.</p>");
});

// 2. Test DB Route (Para sa http://localhost:3000/test-db)
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1 + 1 AS result");
    res.json({ status: "Connected!", data: rows });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("🚀 Server is running on http://localhost:3000");
});