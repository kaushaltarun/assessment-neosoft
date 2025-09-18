import { catchAsync } from "../../utils/universal";
import { Request,Response } from "express";
import {successResponse} from "../../utils/common";
import { orderService} from "../../services";
import { UserType } from "../../config/appContants";


const createOrder=catchAsync(async(req:Request,res:Response)=>{
let data=await orderService.createOrder(req.body,req);
 return successResponse(res, data, "Order Created Sucessfully",200);
})

const submissionOrder=catchAsync(async(req:Request,res:Response)=>{
let data=await orderService.createOrder(req.body,req);
 return successResponse(res, data, "Order submitted Sucessfully",200);
})


const getAllOrder=catchAsync(async(req:Request,res:Response)=>{
let data=await orderService.orderList(req.body);
 return successResponse(res, data, "order list",200);
})

const getOrder=catchAsync(async(req:Request,res:Response)=>{
let data=await orderService.getOrder(req.body);
 return successResponse(res, data, "User loggedIn successfully",200);
})

export{
    createOrder,
     getAllOrder,
     getOrder
}