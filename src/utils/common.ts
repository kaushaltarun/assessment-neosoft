import { Response } from "express";
import jwt, { SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config({quiet:true});

const SECRET_KEY: string = process.env.JWT_SECRET || "defaultsecret";

export const generateToken = (payload: object, expiresInSeconds: number = 5 * 60 * 60): Promise<string> => {
  return new Promise((resolve, reject) => {
    jwt.sign(payload, SECRET_KEY, { expiresIn: expiresInSeconds }, (err, token) => {
      if (err || !token) return reject(err);
      resolve(token);
    });
  });
};


export const successResponse = (
  res: Response,
  data?: any,
  message: string = "Success",
  status: number = 200
) => {
  return res.status(status).json({
    success: true,
    statusCode:status,
    message,
    data,
  });
};

export function errorResponse(res: Response, message: string, statusCode: number) {
  return res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
}


// export const errorResponse = (
//   res: Response,
//   message: string = "Error",
//   status: number = 500
// ) => {
//   return res.status(status).json({
//     statusCode:status,
//     message,
//   });
// };


