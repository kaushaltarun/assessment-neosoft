// src/validations/user.validation.ts
import Joi from "joi";
import { UserRole } from "../../config/appContants";


export const createUser = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string()
           .valid(...Object.values(UserRole)) 
           .required(),
  mobileNo: Joi.string()
               .pattern(/^[0-9]{10}$/)
               .allow('', null), 
  reportTo: Joi.object({
    pm: Joi.string().hex().length(24).allow('', null)  
  }).allow(null),
});