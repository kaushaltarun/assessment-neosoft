"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedRoles = seedRoles;
const data_source_1 = require("./data.source");
const role_entity_1 = require("../entities/role.entity");
const constants_1 = require("./constants");
async function seedRoles() {
    const roleRepo = data_source_1.AppDataSource.getRepository(role_entity_1.Role);
    const roles = Object.values(constants_1.UserRole);
    for (const roleName of roles) {
        const exists = await roleRepo.findOne({ where: { name: roleName } });
        if (!exists) {
            const role = roleRepo.create({ name: roleName });
            await roleRepo.save(role);
        }
    }
}
