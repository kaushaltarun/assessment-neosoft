import { Request } from "express";
import {Types,ObjectId} from "mongoose";
import { User, Admin } from "../../models";
import {
  ILoginResponse,
  ILogin,
  ICreateUser,
} from "../../interface/admin.interface";
import { ApiError } from "../../utils/errorhandler";
import { generateToken } from "../../utils/common";
import { IAdmin } from "../../models/admin.model";
import { StatusCodes, ErrorMessages, UserRole } from "../../config/appContants";

interface PaginationData {
  limit: number;
  page: number;
}

const createUser = async (data: ICreateUser, req: Request): Promise<void> => {
  let adminInfo: any = req?.token;

  if (!adminInfo) {
    throw new ApiError(ErrorMessages.NOT_FOUND, StatusCodes.ACTION_FAILED);
  }

  const existingUser = await User.findOne({ email: data.email }).lean();

  if (existingUser) {
    throw new ApiError(
      ErrorMessages.USER_ALREADY_EXIST,
      StatusCodes.ACTION_FAILED
    );
  }

let createQuery: any = { ...data };

 
  switch (data.role) {
    case UserRole.CLIENT:
      delete createQuery.mobileNo;
      delete createQuery.reportTo;
      break;

    case UserRole.INSPECTION_MANAGER:
const pm = data?.reportTo?.pm as string | Types.ObjectId | undefined;
createQuery.reportTo =
  pm &&
  (
    (typeof pm === "string" && pm.trim().length > 0) ||
    (pm instanceof Types.ObjectId)
  )
    ? { pm }
    : { admin: adminInfo._id };
      break;

    case UserRole.PRECUREMENT_MANAGER:
      delete createQuery.mobileNo;
      delete createQuery.reportTo;
      break;

    default:
      break;
  }


  await User.create(createQuery);

  return
};

export { createUser };
