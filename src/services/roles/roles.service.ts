import { Not, In } from "typeorm";
import { Role } from "../../entities/role.entity";
import { Company } from "../../entities/company.entity";
import { Request } from "express";
import { ApiError } from "../../utils/errorhandler";
import { User } from "../../entities/user.entity";

const roleList = async (req: Request) => {
  const authUser = req.user;

  if (!authUser) {
    throw new ApiError("user not found", 401);
  }

  const users = await User.find({
    where: { company: { id: authUser.company?.id } },
    relations: ["role"],
  });

  console.log(users)

  const assignedRoleIds = users.filter((u) => u.role).map((u) => u.role.id);

  console.log(assignedRoleIds)

  const roles = await Role.find({
    where: {
      isDeleted: false,
      id: assignedRoleIds.length ? Not(In(assignedRoleIds)) : Not(0),
    },
    order: { id: "ASC" },
  });

  return roles

};

export{
    roleList
}
