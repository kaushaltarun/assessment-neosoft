import { Request, Response, NextFunction } from "express";
import { errorResponse } from "./common"; 

export class ApiError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    Object.setPrototypeOf(this, new.target.prototype); 
  }
}


export function errorHandler(
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) {

  console.error("message",err)

  if (err instanceof ApiError) {
    return errorResponse(res, err.message, err.statusCode);
  }


  if (err.name === "ValidationError") {
    return errorResponse(res, err.message, 400);
  }

  
  return errorResponse(res, "Internal Server Error", 500);
}
