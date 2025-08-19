import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";
import { ApiError } from "../utils/errorhandler";
import { User } from "../entities/user.entity";

dotenv.config({ quiet: true });

const secret = process.env.JWT_SECRET as string;

interface DecodedToken extends JwtPayload {
  email: string;
  role?: string;
}

export const auth = (allowedRoles: string[] = []) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers["authorization"];
      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        throw new ApiError("Unauthorized: No token provided", 401);
      }

      const token = authHeader.split(" ")[1];
      const decoded = jwt.verify(token, secret) as DecodedToken;

      const user = await User.findOne({
        where: { email: decoded.email, isDeleted: false },
        relations: ["role","company"],
      });

      if (!user) {
        throw new ApiError("Unauthorized: User not found", 401);
      }

      console.log({user})

      if (allowedRoles.length > 0 && !allowedRoles.includes(user.role.name)) {
        throw new ApiError("Forbidden: Insufficient permissions", 403);
      }

      // attach user to request
      (req as any).user = user;
      next();
    } catch (err: any) {
      if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
        return next(new ApiError("Unauthorized: Invalid or expired token", 401));
      }
      next(err);
    }
  };
};
