import Joi from "joi";

export const createAdminSchema = Joi.object({
    username: Joi.string().min(6).required(),
    password: Joi.string().min(6).required(),
    email: Joi.string().email().required(),
    name: Joi.string().required(),
    isActtive: Joi.boolean().optional(),
});