import { Request } from "express";
import { User,Token } from "../../models";
import {  ILogin } from "../../interface/user.interface";
import { IUser } from "../../models/user.model";
import { ApiError } from "../../utils/errorhandler";
import { generateToken } from "../../utils/common";


interface PaginationData {
  limit: number;
  page: number;
}



const login = async (data: ILogin): Promise<IUser> => {
  
  let userData = await User.findOne({
    $or: [{email: data.user},{mobileNo:data.user}] 
  });


  if (!userData) {
    throw new ApiError("User not found", 401);
  }

  if (!(await userData.comparePassword(data.password))) {
    throw new ApiError("User not found", 401);
  }

  // let token = await generateToken({
  //   ...userData,
  // });

  return userData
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
