import {IAdmin} from "../models/admin.model"
import {Types} from "mongoose";
import { UserRole } from "../config/appContants";

export interface ILoginResponse {
    _id:Types.ObjectId;
    email: string;
    username:string,
    isVerified:boolean,
    isDeleted:boolean
}

export interface ILogin{
     email:string;
    password:string;
}


export interface ICreateUser{
    mobileNo?:string,
    role:UserRole,
    email:string,
    password:string,
    reportTo?:{
        pm?:Types.ObjectId,
        admin?:Types.ObjectId
    }
}