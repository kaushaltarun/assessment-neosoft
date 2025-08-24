"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiError = void 0;
exports.errorHandler = errorHandler;
const common_1 = require("./common");
class ApiError extends Error {
    constructor(message, statusCode = 500) {
        super(message);
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}
exports.ApiError = ApiError;
function errorHandler(err, req, res, next) {
    console.error("message", err);
    if (err instanceof ApiError) {
        return (0, common_1.errorResponse)(res, err.message, err.statusCode);
    }
    if (err.name === "ValidationError") {
        return (0, common_1.errorResponse)(res, err.message, 400);
    }
    return (0, common_1.errorResponse)(res, "Internal Server Error", 500);
}
