// import { Request, Response, NextFunction } from "express";
// import { errorResponse } from "./common"; 

// export class ApiError extends Error {
//   statusCode: number;
//   constructor(message: string, statusCode = 500) {
//     super(message);
//     this.statusCode = statusCode;
//     Object.setPrototypeOf(this, new.target.prototype); 
//   }
// }


// export function errorHandler(
//   err: any,
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {

//   console.error("message",err)

//   if (err instanceof ApiError) {
//     return errorResponse(res, err.message, err.statusCode);
//   }


//   if (err.name === "ValidationError") {
//     return errorResponse(res, err.message, 400);
//   }

  
//   return errorResponse(res, "Internal Server Error", 500);
// }

import { Request, Response, NextFunction } from "express";
import { errorResponse } from "./common"; 
import { AppError } from "./errors";

export class ApiError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// Extend ApiError for authentication-specific errors
export class AuthFailedError extends ApiError {
  constructor(message = "Please authenticate", statusCode = 401) {
    super(message, statusCode);
  }
}


// export function errorHandler(
//   err: any,
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {
//   console.error("message", err);

//   if (err instanceof ApiError) {
//     console.log(err.message,err.statusCode)
//     return errorResponse(res, err.message, err.statusCode);
//   }

//   if (err.name === "ValidationError") {
//     return errorResponse(res, err.message, 400);
//   }

//   return errorResponse(res, "Internal Server Error", 500);
// }

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  console.error("message", err);

  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      statusCode: err.statusCode,
      message: err.message,
      ...(err.data && { data: err.data }),
    });
  }

   if (err instanceof ApiError) {
     return errorResponse(res, err.message, err.statusCode);
  }

   

  return res.status(500).json({
    statusCode: 500,
    message: "Internal Server Error",
  });
}


