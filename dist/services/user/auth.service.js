"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userlisting = exports.userProfile = exports.login = exports.createUser = void 0;
const user_entity_1 = require("../../entities/user.entity");
const errorhandler_1 = require("../../utils/errorhandler");
const common_1 = require("../../utils/common");
const createUser = async (req) => {
    let data = req.body;
    let authUser = req.user;
    if (!authUser) {
        throw new errorhandler_1.ApiError("user not found", 401);
    }
    if (authUser?.company?.id != data.companyId) {
        throw new errorhandler_1.ApiError("you are not authorized to perform this action", 403);
    }
    let userData = await user_entity_1.User.findOne({ where: { email: data.email } });
    if (userData) {
        throw new errorhandler_1.ApiError("user not found", 401);
    }
    const user = new user_entity_1.User();
    user.name = data?.name;
    user.email = data?.email;
    user.password = data?.password;
    if (data.companyId) {
        user.company = { id: data.companyId };
    }
    if (data.roleId) {
        let roleAvailable = await user_entity_1.User.find({
            where: {
                company: { id: data.companyId },
                role: { id: data.roleId },
                isDeleted: false,
            },
            relations: ["company", "role"],
        });
        if (!roleAvailable) {
            throw new errorhandler_1.ApiError("role is Already assigned", 401);
        }
    }
    user.role = { id: data.roleId };
    (user.createdBy = { id: authUser.id }), await user.save();
    return;
};
exports.createUser = createUser;
const login = async (data) => {
    let userData = await user_entity_1.User.findOne({
        where: { email: data.email },
        relations: ["role", "company"],
    });
    if (!userData) {
        throw new errorhandler_1.ApiError("User not found", 401);
    }
    if (!(await userData.comparePassword(data.password))) {
        throw new errorhandler_1.ApiError("User not found", 401);
    }
    let token = await (0, common_1.generateToken)({
        ...userData,
    });
    return {
        token,
        userInfo: {
            userId: userData.id,
            roleId: userData.role.id,
            companyId: userData.company.id,
        },
    };
};
exports.login = login;
const userProfile = async (req) => {
    if (!req.user) {
        throw new errorhandler_1.ApiError("Unauthorized", 401);
    }
    let userData = await user_entity_1.User.findOne({
        where: { email: req?.user.email, isDeleted: false },
        relations: ["role", "company"],
    });
    if (!userData) {
        throw new errorhandler_1.ApiError("User not found", 401);
    }
    return {
        ...userData,
    };
};
exports.userProfile = userProfile;
const userlisting = async (data, authUser) => {
    let { limit, page } = data;
    let skip = limit * page;
    const [users, total] = await user_entity_1.User.findAndCount({
        where: { company: { id: authUser.user?.company?.id }, isDeleted: false },
        relations: ["role", "company"],
        take: limit,
        skip: skip,
        order: { id: "ASC" }, // optional ordering
    });
    return {
        users,
        total
    };
};
exports.userlisting = userlisting;
