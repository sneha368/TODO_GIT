import express from "express";

import dotenv from "dotenv";
import connection from "./db/db.js";



dotenv.config();
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend working...");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
