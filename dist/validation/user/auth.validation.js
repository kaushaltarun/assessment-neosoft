"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userlisting = exports.login = exports.createUser = void 0;
// src/validations/user.validation.ts
const joi_1 = __importDefault(require("joi"));
exports.createUser = joi_1.default.object({
    name: joi_1.default.string().min(3).max(50).required(),
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().min(6).required(),
    companyId: joi_1.default.number().required(),
    roleId: joi_1.default.number().required()
});
exports.login = joi_1.default.object({
    email: joi_1.default.string().email().required(),
    password: joi_1.default.string().min(6).required(),
});
exports.userlisting = joi_1.default.object({
    limit: joi_1.default.number().default(10),
    page: joi_1.default.number().default(0),
});
