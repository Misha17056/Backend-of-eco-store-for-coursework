const Joi = require('joi');

const roles = ['manager', 'customer'];

const userCreateSchema = Joi.object({
  username: Joi.string().min(3).required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid(...roles).required(),
  customer: Joi.string().hex().length(24)
}).unknown(false);

const userUpdateSchema = Joi.object({
  username: Joi.string().min(3),
  password: Joi.string().min(6),
  role: Joi.string().valid(...roles),
  customer: Joi.string().hex().length(24)
}).min(1).unknown(false);

module.exports = { userCreateSchema, userUpdateSchema };