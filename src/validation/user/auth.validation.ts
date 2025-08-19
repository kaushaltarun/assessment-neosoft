// src/validations/user.validation.ts
import Joi from "joi";

export const createUser = Joi.object({
  name: Joi.string().min(3).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  companyId:Joi.number().required(),
  roleId:Joi.number().required()
});


export const login = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

export const userlisting=Joi.object({
  limit: Joi.number().default(10),
  page: Joi.number().default(0),
});

