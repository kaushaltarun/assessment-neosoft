"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.auth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
const errorhandler_1 = require("../utils/errorhandler");
const user_entity_1 = require("../entities/user.entity");
dotenv_1.default.config({ quiet: true });
const secret = process.env.JWT_SECRET;
const auth = (allowedRoles = []) => {
    return async (req, res, next) => {
        try {
            const authHeader = req.headers["authorization"];
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                throw new errorhandler_1.ApiError("Unauthorized: No token provided", 401);
            }
            const token = authHeader.split(" ")[1];
            const decoded = jsonwebtoken_1.default.verify(token, secret);
            const user = await user_entity_1.User.findOne({
                where: { email: decoded.email, isDeleted: false },
                relations: ["role", "company"],
            });
            if (!user) {
                throw new errorhandler_1.ApiError("Unauthorized: User not found", 401);
            }
            if (allowedRoles.length > 0 && !allowedRoles.includes(user.role.name)) {
                throw new errorhandler_1.ApiError("Forbidden: Insufficient permissions", 403);
            }
            // attach user to request
            req.user = user;
            next();
        }
        catch (err) {
            if (err.name === "JsonWebTokenError" || err.name === "TokenExpiredError") {
                return next(new errorhandler_1.ApiError("Unauthorized: Invalid or expired token", 401));
            }
            next(err);
        }
    };
};
exports.auth = auth;
