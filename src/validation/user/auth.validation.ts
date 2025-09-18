// src/validations/user.validation.ts
import Joi from "joi";

export const createUser = Joi.object({
  user: Joi.string().required(),
  password: Joi.string().min(6).required(),

});


export const login = Joi.object({
  user: Joi.string().required(),
  password: Joi.string().min(6).required(),
});

export const userlisting=Joi.object({
  limit: Joi.number().default(10),
  page: Joi.number().default(0),
});

