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
   return res.status(201).json({messsage:"hello from server"})
})

app.use(errorHandler)


export default app;
