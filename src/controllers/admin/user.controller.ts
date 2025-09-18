import { catchAsync } from "../../utils/universal";
import { Request,Response } from "express";
import {successResponse} from "../../utils/common";
import { adminUserService} from "../../services";
import { UserType } from "../../config/appContants";
import { IAdmin } from "../../models/admin.model";

const createUser=catchAsync(async(req:Request,res:Response)=>{
 let data=await adminUserService.createUser(req.body,req);
 return successResponse(res,data ,"User created successfully",200);
})


export{
  createUser
}