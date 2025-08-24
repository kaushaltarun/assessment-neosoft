"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.list = void 0;
const universal_1 = require("../../utils/universal");
const common_1 = require("../../utils/common");
const services_1 = require("../../services");
const list = (0, universal_1.catchAsync)(async (req, res) => {
    const data = await services_1.roleService.roleList(req);
    return (0, common_1.successResponse)(res, data, "role list", 201);
});
exports.list = list;
