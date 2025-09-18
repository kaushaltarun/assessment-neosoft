import { catchAsync } from "../../utils/universal";
import { Request,Response } from "express";
import {successResponse} from "../../utils/common";
import { adminAuthService ,tokenService} from "../../services";
import { UserType } from "../../config/appContants";
import { IAdmin } from "../../models/admin.model";

const login=catchAsync(async(req:Request,res:Response)=>{
let adminInfo=await adminAuthService.login(req.body);
const token=await tokenService.generateAuthToken(adminInfo,UserType.ADMIN)
let data={
    _id:adminInfo._id,
    email:adminInfo.email,
    token:token
}
 return successResponse(res, data, "User loggedIn successfully",200);
})

const logout=catchAsync(async(req:Request,res:Response)=>{
const data=await adminAuthService.logout(req);
 return successResponse(res, data, "User loggedout successfully",200);
})


export{
    login,
    logout
}