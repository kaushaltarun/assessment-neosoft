import { AppDataSource } from "./data.source";
import { Role } from "../entities/role.entity";
import { UserRole } from "./constants";


export async function seedRoles() {
  const roleRepo = AppDataSource.getRepository(Role);
  const roles = Object.values(UserRole);

  for (const roleName of roles) {
    const exists = await roleRepo.findOne({ where: { name: roleName } });

    if (!exists) {
      const role = roleRepo.create({ name: roleName });
      await roleRepo.save(role);
    }
  }
}
