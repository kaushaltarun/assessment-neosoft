import { catchAsync } from "../../utils/universal";
import { Request,Response } from "express";
import {successResponse} from "../../utils/common";
import { roleService } from "../../services";


const list=catchAsync(async(req:Request,res:Response)=>{
const data=await roleService.roleList(req);
 return successResponse(res, data, "role list",201);
})

export{
    list
}