"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllUsers = exports.userProfile = exports.login = exports.createUser = void 0;
const universal_1 = require("../../utils/universal");
const common_1 = require("../../utils/common");
const services_1 = require("../../services");
const createUser = (0, universal_1.catchAsync)(async (req, res) => {
    const data = await services_1.userAuthService.createUser(req);
    return (0, common_1.successResponse)(res, data, "User created successfully", 201);
});
exports.createUser = createUser;
const login = (0, universal_1.catchAsync)(async (req, res) => {
    const data = await services_1.userAuthService.login(req.body);
    return (0, common_1.successResponse)(res, data, "User loggedIn successfully", 200);
});
exports.login = login;
const userProfile = (0, universal_1.catchAsync)(async (req, res) => {
    const data = await services_1.userAuthService.userProfile(req);
    return (0, common_1.successResponse)(res, data, "User loggedIn successfully", 200);
});
exports.userProfile = userProfile;
const getAllUsers = (0, universal_1.catchAsync)(async (req, res) => {
    const limit = Number(req.query.limit) || 10;
    const page = Number(req.query.page) || 0;
    const data = await services_1.userAuthService.userlisting({ limit, page }, req);
    return (0, common_1.successResponse)(res, data, "User listing", 200);
});
exports.getAllUsers = getAllUsers;
