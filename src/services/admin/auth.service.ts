import { Request } from "express";
import { User, Token, Admin } from "../../models";
import { ILoginResponse, ILogin } from "../../interface/admin.interface";
import { ApiError } from "../../utils/errorhandler";
import { generateToken } from "../../utils/common";
import { IAdmin } from "../../models/admin.model";

interface PaginationData {
  limit: number;
  page: number;
}

const login = async (data: ILogin): Promise<IAdmin> => {
  let userData = await Admin.findOne({
    email: data.email,
  });

  if (!userData) {
    throw new ApiError("User not found", 401);
  }

  if (!(await userData.comparePassword(data.password))) {
    throw new ApiError("User not found", 401);
  }

  return userData;
};

const logout = async (req: Request): Promise<void> => {
  let token: any = req?.token;

  if (!token) {
    throw new ApiError("User not found", 401);
  }



  await Token.findOneAndUpdate(
    {
      _id: token._id,
    },
    {
      isDeleted: true,
    },
    {
      new: true,
    }
  );

  return;
};

export { login, logout };
