import dotenv from "dotenv";
import app from "./app";
import { AppDataSource } from "./config/data.source";
import mysql from "mysql2/promise";
import { seedRoles } from "./config/seed";

dotenv.config({quiet:true});

const PORT = process.env.PORT || 5000;

async function ensureDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`
  );
  await connection.end();
}

async function startServer() {
  try {

    await ensureDatabase();
    await AppDataSource.initialize();
    console.log("Database connected successfully");
      // await seedRoles();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}, PID: ${process.pid}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
  }
}

startServer();
