import express, { Request, Response,NextFunction } from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from 'helmet';
import router from "./routes";
import { errorHandler } from "./utils/errorhandler";
import passport from 'passport';
// import { jwtStrategy } from '../src/config/passport';
import { jwtStrategy } from './config/passport';
import swaggerUi from 'swagger-ui-express';
import { swaggerDocument } from './docs/swagger';
// import swaggerJsdoc from 'swagger-jsdoc';
// import userSwagger from "./swagger/user.swagger.json"



passport.use(jwtStrategy);

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan("dev"));
app.use(passport.initialize());
app.use("/api/v1",router);


app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/welcome",(req:Request,res:Response)=>{
  res.json({message:"hi server is working"})
});


app.use(errorHandler)

// app.use((err: any, req: Request, res: Response, next: NextFunction) => {
//   console.error(err);

//   res.status(500).json({
//     message: err.message || "Internal Server Error",
//   });
// });



export default app;
