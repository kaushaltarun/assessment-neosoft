import { catchAsync } from "../../utils/universal";
import { Request,Response } from "express";
import {successResponse} from "../../utils/common";
import { userAuthService,tokenService } from "../../services";
import { UserRole, UserType } from "../../config/appContants";


// const createUser=catchAsync(async(req:Request,res:Response)=>{
// const data=await userAuthService.createUser(req);
//  return successResponse(res, data, "User created successfully",201);
// })

const login=catchAsync(async(req:Request,res:Response)=>{
const userInfo=await userAuthService.login(req.body);
const role = (userInfo.role as string) as UserType;
let token=await tokenService.generateAuthToken(userInfo,role);
let data={
    _id:userInfo._id,
   email:userInfo.email,
   mobileNo:userInfo?.mobileNo,
   token:token,
   role:role
}
 return successResponse(res, data, "User loggedIn successfully",200);
})


const logout=catchAsync(async(req:Request,res:Response)=>{
const data=await userAuthService.logout(req);
 return successResponse(res, data, "User loggedout successfully",200);
})

// const userProfile=catchAsync(async(req:Request,res:Response)=>{
// const data=await userAuthService.userProfile(req);
//  return successResponse(res, data, "User loggedIn successfully",200);
// })

// const getAllUsers=catchAsync(async(req:Request,res:Response)=>{
// const limit = Number(req.query.limit) || 10;
// const page = Number(req.query.page) || 0;
// const data=await userAuthService.userlisting({limit,page},req);
//  return successResponse(res, data, "User listing",200);
// })

export{
    login,
    logout
}