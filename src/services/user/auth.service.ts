import { Request } from "express";
import { User } from "../../entities/user.entity";
import { IUser, ILogin } from "../../interface/user.interface";
import { ApiError } from "../../utils/errorhandler";
import { generateToken } from "../../utils/common";
import { Company } from "../../entities/company.entity";
import { Role } from "../../entities/role.entity";

interface PaginationData {
  limit: number;
  page: number;
}

const createUser = async (req: Request): Promise<void> => {
  let data: IUser = req.body;
  let authUser = req.user;

  if (!authUser) {
    throw new ApiError("user not found", 401);
  }

  if(authUser?.company?.id!=data.companyId)
  {
    throw new ApiError("you are not authorized to perform this action",403)
  }

  let userData = await User.findOne({ where: { email: data.email } });

  if (userData) {
    throw new ApiError("user not found", 401);
  }

  const user = new User();
  user.name = data?.name;
  user.email = data?.email;
  user.password = data?.password;
  if (data.companyId) {
    user.company = { id: data.companyId } as Company;
  }
  if (data.roleId) {
    let roleAvailable = await User.find({
      where: {
        company: { id: data.companyId },
        role: { id: data.roleId },
        isDeleted: false,
      },
      relations: ["company", "role"],
    });
    if (!roleAvailable) {
      throw new ApiError("role is Already assigned", 401);
    }
  }
  user.role = { id: data.roleId } as Role;
  (user.createdBy = { id: authUser.id } as User), await user.save();

  return;
};

const login = async (data: ILogin): Promise<Object> => {
  
  let userData = await User.findOne({
    where: { email: data.email },
    relations: ["role", "company"],
  });

 

  if (!userData) {
    throw new ApiError("User not found", 401);
  }

  if (!(await userData.comparePassword(data.password))) {
    throw new ApiError("User not found", 401);
  }

  let token = await generateToken({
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

const userProfile = async (req: Request): Promise<Object> => {
  if (!req.user) {
    throw new ApiError("Unauthorized", 401);
  }

  let userData = await User.findOne({
    where: { email: req?.user.email, isDeleted: false },
    relations: ["role", "company"],
  });

  if (!userData) {
    throw new ApiError("User not found", 401);
  }

  return {
    ...userData,
  };
};


const userlisting=async(data:PaginationData,authUser:Request)=>{
  let {limit,page}=data;
  let skip=limit*page;

    const [users, total] = await User.findAndCount({
    where: { company: { id: authUser.user?.company?.id }, isDeleted: false },
    relations: ["role", "company"],
    take: limit,
    skip: skip,
    order: { id: "ASC" }, // optional ordering
  });

  return {
    users,
    total
  }
}

export { createUser, login, userProfile,userlisting };
