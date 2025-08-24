"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleList = void 0;
const typeorm_1 = require("typeorm");
const role_entity_1 = require("../../entities/role.entity");
const errorhandler_1 = require("../../utils/errorhandler");
const user_entity_1 = require("../../entities/user.entity");
const roleList = async (req) => {
    const authUser = req.user;
    if (!authUser) {
        throw new errorhandler_1.ApiError("user not found", 401);
    }
    const users = await user_entity_1.User.find({
        where: { company: { id: authUser.company?.id } },
        relations: ["role"],
    });
    console.log(users);
    const assignedRoleIds = users.filter((u) => u.role).map((u) => u.role.id);
    console.log(assignedRoleIds);
    const roles = await role_entity_1.Role.find({
        where: {
            isDeleted: false,
            id: assignedRoleIds.length ? (0, typeorm_1.Not)((0, typeorm_1.In)(assignedRoleIds)) : (0, typeorm_1.Not)(0),
        },
        order: { id: "ASC" },
    });
    return roles;
};
exports.roleList = roleList;
