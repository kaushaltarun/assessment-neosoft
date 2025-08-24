"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const app_1 = __importDefault(require("./app"));
const data_source_1 = require("./config/data.source");
const promise_1 = __importDefault(require("mysql2/promise"));
dotenv_1.default.config({ quiet: true });
const PORT = process.env.PORT || 5000;
async function ensureDatabase() {
    const connection = await promise_1.default.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
    await connection.end();
}
async function startServer() {
    try {
        await ensureDatabase();
        await data_source_1.AppDataSource.initialize();
        console.log("Database connected successfully");
        // await seedRoles();
        app_1.default.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}, PID: ${process.pid}`);
        });
    }
    catch (error) {
        console.error("Error starting server:", error);
    }
}
startServer();
