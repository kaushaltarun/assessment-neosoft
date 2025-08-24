import express, { Request, Response } from "express";
import cors from "cors";
import morgan from "morgan";
import router from "./routes";
import { errorHandler } from "./utils/errorhandler";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/v1",router);

app.get("/welcome",(req:Request,res:Response)=>{
     const pid = process.pid;           // OS process ID
  const pmId = process.env.pm_id;    // PM2 worker ID
  console.log(`Request handled by Worker PID: ${pid}, PM2 ID: ${pmId}`);
  res.send(`Hello from Worker PID: ${pid}, PM2 ID: ${pmId}`);
})

app.use(errorHandler)


export default app;
