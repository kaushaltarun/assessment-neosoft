"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const common_1 = require("../utils/common");
const validate = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, { abortEarly: false });
        if (error) {
            const message = error.details.map((d) => d.message).join(", ");
            return (0, common_1.errorResponse)(res, message, 400);
        }
        next();
    };
};
exports.validate = validate;
