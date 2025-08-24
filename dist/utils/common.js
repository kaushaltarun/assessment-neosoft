"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorResponse = exports.successResponse = exports.generateToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ quiet: true });
const SECRET_KEY = process.env.JWT_SECRET || "defaultsecret";
const generateToken = (payload, expiresInSeconds = 5 * 60 * 60) => {
    return new Promise((resolve, reject) => {
        jsonwebtoken_1.default.sign(payload, SECRET_KEY, { expiresIn: expiresInSeconds }, (err, token) => {
            if (err || !token)
                return reject(err);
            resolve(token);
        });
    });
};
exports.generateToken = generateToken;
const successResponse = (res, data, message = "Success", status = 200) => {
    return res.status(status).json({
        success: true,
        statusCode: status,
        message,
        data,
    });
};
exports.successResponse = successResponse;
const errorResponse = (res, message = "Error", status = 500) => {
    return res.status(status).json({
        statusCode: status,
        message,
    });
};
exports.errorResponse = errorResponse;
