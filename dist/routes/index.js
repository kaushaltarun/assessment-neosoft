"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("../routes/user/auth.routes"));
const role_routes_1 = __importDefault(require("../routes/roles/role.routes"));
const router = (0, express_1.Router)();
const defaultRouter = [
    {
        path: "/user/auth",
        route: auth_routes_1.default,
    },
    {
        path: "/roles/info",
        route: role_routes_1.default,
    },
];
defaultRouter.forEach((routes) => {
    router.use(routes.path, routes.route);
});
exports.default = router;
