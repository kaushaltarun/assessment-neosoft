import Joi from "joi";

const questionSchema = Joi.object({
  question: Joi.string().required(),
  answerType: Joi.string()
    .valid("text", "boolean", "dropdown", "multi-choice", "image")
    .required(),

  options: Joi.when("answerType", {
  is: Joi.valid("dropdown", "multi-choice", "boolean"), 
  then: Joi.array().items(Joi.string()).min(1).required(),
  otherwise: Joi.forbidden(),
}),


  required: Joi.boolean().default(false),

  answer: Joi.alternatives()
    .try(Joi.string(), Joi.boolean(), Joi.array(), Joi.object())
    .optional(),

  imageUrl: Joi.string().uri().optional(),
});

export const createChecklistSchema = Joi.object({
  title: Joi.string().required(),
  client: Joi.string()
    .regex(/^[0-9a-fA-F]{24}$/)
    .required()
    .messages({
      "string.pattern.base": "Client must be a valid MongoDB ObjectId",
    }),
  status: Joi.string().valid("pending", "in-progress", "completed").default("pending"),
  checklistSections: Joi.array().items(questionSchema).min(1).required(),
});
