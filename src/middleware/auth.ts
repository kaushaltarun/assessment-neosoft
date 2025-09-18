import passport from "passport";
import { Request, Response, NextFunction } from "express";
import { UserType, ErrorMessages, StatusCodes } from "../config/appContants";
import { AuthFailedError } from "../utils/errors";

// Interfaces for token user types
interface BaseUser {
  isDeleted?: boolean;
  isBlocked?: boolean;
  isVerified?: boolean;
}

interface Token {
  role: UserType;
  admin?: BaseUser;
  user?: BaseUser;
  pm?: BaseUser;
}

// Extend Express Request to include token
declare global {
  namespace Express {
    interface Request {
      token?: Token;
    }
  }
}

// ✅ Single verifyCallback that supports multiple roles
const verifyCallback =
  (
    req: Request,
    resolve: () => void,
    reject: (error: Error) => void,
    allowedRoles: UserType[]
  ) =>
  async (err: Error | null, token: Token | false, info: any): Promise<void> => {
    if (err || info || !token) {
      return reject(new AuthFailedError());
    }

    // ✅ Role check
    if (allowedRoles.length > 0 && !allowedRoles.includes(token.role)) {
      return reject(
        new AuthFailedError(
          ErrorMessages.UNAUTHORIZED,
          StatusCodes.AUTH_FAILED
        )
      );
    }

    // ✅ Role-specific validations
    switch (token.role) {
      case UserType.ADMIN:
        if (!token.admin) return reject(new AuthFailedError());
        if (token.admin.isDeleted) {
          return reject(
            new AuthFailedError(
              ErrorMessages.ACCOUNT_DELETED,
              StatusCodes.ACTION_FAILED
            )
          );
        }
        if (token.admin.isBlocked) {
          return reject(
            new AuthFailedError(
              ErrorMessages.ACCOUNT_BLOCKED,
              StatusCodes.ACTION_FAILED
            )
          );
        }
        break;

      case UserType.CLIENT:
        if (!token.user) return reject(new AuthFailedError());
        if (token.user.isDeleted) {
          return reject(
            new AuthFailedError(
              ErrorMessages.ACCOUNT_DELETED,
              StatusCodes.ACTION_FAILED
            )
          );
        }
        if (token.user.isBlocked) {
          return reject(
            new AuthFailedError(
              ErrorMessages.ACCOUNT_BLOCKED,
              StatusCodes.AUTH_FAILED
            )
          );
        }
        break;

      case UserType.PRECUREMENT_MANAGER:
        if (!token.pm) return reject(new AuthFailedError());
        if (token.pm.isDeleted) {
          return reject(
            new AuthFailedError(
              ErrorMessages.ACCOUNT_DELETED,
              StatusCodes.ACTION_FAILED
            )
          );
        }
        if (token.pm.isBlocked) {
          return reject(
            new AuthFailedError(
              ErrorMessages.ACCOUNT_BLOCKED,
              StatusCodes.ACTION_FAILED
            )
          );
        }
        break;
    }

    req.token = token;
    return resolve();
  };

// ✅ Auth middleware supporting single or multiple roles
const auth =
  (roles?: UserType | UserType[]) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers.authorization;

    // Normalize roles into an array
    const allowedRoles = Array.isArray(roles) ? roles : roles ? [roles] : [];

    // Public route (no roles required)
    if (allowedRoles.length === 0) {
      if (authHeader && authHeader.startsWith("Bearer ")) {
        passport.authenticate(
          "jwt",
          { session: false },
          verifyCallback(req, () => next(), (err) => next(err), allowedRoles)
        )(req, res, next);
      } else {
        return next(); // no auth required
      }
      return;
    }

    // Protected route (roles required)
    passport.authenticate(
      "jwt",
      { session: false },
      verifyCallback(req, () => next(), (err) => next(err), allowedRoles)
    )(req, res, next);
  };

export default auth;


// import passport from 'passport';
// import { Request, Response, NextFunction } from 'express';
// import {
//   UserType,
//   ErrorMessages,
//   StatusCodes,
// } from '../config/appContants';
// import { AuthFailedError } from '../utils/errors';

// // Interfaces for token user types
// interface BaseUser {
//   isDeleted?: boolean;
//   isBlocked?: boolean;
//   isVerified?: boolean;
// }

// interface Token {
//   role: string;
//   admin?: BaseUser;
//   user?: BaseUser;
//   pm?: BaseUser;
// }

// // Extend Express Request to include token
// declare global {
//   namespace Express {
//     interface Request {
//       token?: Token;
//     }
//   }
// }

// const verifyCallback =
//   (
//     req: Request,
//     resolve: () => void,
//     reject: (error: Error) => void,
//     role?: string
//   ) =>
//   async (
//     err: Error | null,
//     token: Token | false,
//     info: any
//   ): Promise<void> => {
//     if (err || info || !token) {
//       return reject(new AuthFailedError());
//     }

//     if (role && token.role !== role) {
//       return reject(
//         new AuthFailedError(
//           ErrorMessages.UNAUTHORIZED,
//           StatusCodes.AUTH_FAILED
//         )
//       );
//     }

//     // Role-based checks
//     switch (token.role) {
//       case UserType.ADMIN:
//         if (!token.admin) return reject(new AuthFailedError());
//         if (token.admin.isDeleted) {
//           return reject(
//             new AuthFailedError(
//               ErrorMessages.ACCOUNT_DELETED,
//               StatusCodes.ACTION_FAILED
//             )
//           );
//         }
//         if (token.admin.isBlocked) {
//           return reject(
//             new AuthFailedError(
//               ErrorMessages.ACCOUNT_BLOCKED,
//               StatusCodes.ACTION_FAILED
//             )
//           );
//         }
//         break;

//       case UserType.USER:
//         if (!token.user) return reject(new AuthFailedError());
//         if (token.user.isDeleted) {
//           return reject(
//             new AuthFailedError(
//               ErrorMessages.ACCOUNT_DELETED,
//               StatusCodes.ACTION_FAILED
//             )
//           );
//         }
//         if (token.user.isBlocked) {
//           return reject(
//             new AuthFailedError(
//               ErrorMessages.ACCOUNT_BLOCKED,
//               StatusCodes.AUTH_FAILED
//             )
//           );
//         }
//         break;

//       case UserType.PRECUREMENT_MANAGER:
//         if (!token.pm) return reject(new AuthFailedError());
//         if (token.pm.isDeleted) {
//           return reject(
//             new AuthFailedError(
//               ErrorMessages.ACCOUNT_DELETED,
//               StatusCodes.ACTION_FAILED
//             )
//           );
//         }
//         if (token.pm.isBlocked) {
//           return reject(
//             new AuthFailedError(
//               ErrorMessages.ACCOUNT_BLOCKED,
//               StatusCodes.ACTION_FAILED
//             )
//           );
//         }
//         break;
//     }

//     req.token = token;
//     return resolve();
//   };


//   const auth =
//   (roles?: UserType | UserType[]) =>
//   (req: Request, res: Response, next: NextFunction): void => {
//     const authHeader = req.headers.authorization;

//     // Normalize roles into an array
//     const allowedRoles = Array.isArray(roles) ? roles : roles ? [roles] : [];

//     // If no roles are required (public route)
//     if (allowedRoles.length === 0) {
//       if (authHeader && authHeader.startsWith("Bearer ")) {
//         passport.authenticate(
//           "jwt",
//           { session: false },
//           verifyCallback(req, () => next(), (err) => next(err), allowedRoles)
//         )(req, res, next);
//       } else {
//         return next(); // No auth required
//       }
//       return;
//     }

//     // If roles are required (protected route)
//     passport.authenticate(
//       "jwt",
//       { session: false },
//       verifyCallback(req, () => next(), (err) => next(err), allowedRoles)
//     )(req, res, next);
//   };

// // Example verifyCallback modification
// const verifyCallback =
//   (req: Request, done: Function, fail: Function, allowedRoles: UserType[]) =>
//   (err: any, user: any, info: any) => {
//     if (err || !user) return fail(err || info);

//     // ✅ Check if user role is allowed
//     if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
//       return fail("Forbidden: insufficient permissions");
//     }

//     req.user = user;
//     return done();
//   };



//   // const auth =
//   // (role?: string) =>
//   // (req: Request, res: Response, next: NextFunction): void => {
//   //   const authHeader = req.headers.authorization;

//   //   // If no role required
//   //   if (!role) {
//   //     if (authHeader && authHeader.startsWith("Bearer ")) {
//   //       passport.authenticate(
//   //         "jwt",
//   //         { session: false },
//   //         verifyCallback(req, () => next(), (err) => next(err), role)
//   //       )(req, res, next);
//   //     } else {
//   //       // No auth required, just continue
//   //       next();
//   //     }
//   //     return;
//   //   }

//   //   // If a specific role is required
//   //   if (
//   //     role === UserType.ADMIN ||
//   //     role === UserType.USER ||
//   //     role === UserType.PRECUREMENT_MANAGER ||
//   //     role === UserType.INSPECTION_MANAGER
//   //   ) {
//   //     passport.authenticate(
//   //       "jwt",
//   //       { session: false },
//   //       verifyCallback(req, () => next(), (err) => next(err), role)
//   //     )(req, res, next);
//   //     return;
//   //   }

    
//   //   next();
//   // };



// export default auth;



// // import { Request, Response, NextFunction } from "express";
// // import jwt, { JwtPayload } from "jsonwebtoken";
// // import dotenv from "dotenv";
// // import { ApiError } from "../utils/errorhandler";
// // import { User } from "../models";

// // dotenv.config({ quiet: true });

// // const secret = process.env.JWT_SECRET as string;

// // interface DecodedToken extends JwtPayload {
// //   email: string;
// //   role?: string;
// // }

// // export const auth = (allowedRoles: string[] = []) => {
// //   return async (req: Request, res: Response, next: NextFunction) => {
// //     try {
// //       const authHeader = req.headers["authorization"];
// //       if (!authHeader || !authHeader.startsWith("Bearer ")) {
// //         throw new ApiError("Unauthorized: No token provided", 401);
// //       }

// //       const token = authHeader.split(" ")[1];
// //       const decoded = jwt.verify(token, secret) as DecodedToken;

// //       const user = await User.findOne({
// //         id: decoded.email
// //       });

// //       if (!user) {
// //         throw new ApiError("Unauthorized: User not found", 401);
// //       }

    

// //       // if (allowedRoles.length > 0 && !allowedRoles.includes(user.role.name)) {
// //       //   throw new ApiError("Forbidden: Insufficient permissions", 403);
// //       // }
// //       (req as any).user = user;
// //       next();
// //     } catch (err: any) {
// //       if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
// //         return next(new ApiError("Unauthorized: Invalid or expired token", 401));
// //       }
// //       next(err);
// //     }
// //   };
// // };
