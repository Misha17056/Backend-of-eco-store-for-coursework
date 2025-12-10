const Joi = require('joi');

const customerCreateSchema = Joi.object({
  full_name: Joi.string().min(3).required(),
  contacts: Joi.object({
    email: Joi.string().email().required(),
    phone: Joi.string().required()
  }).required(),
  address: Joi.object({
    city: Joi.string(),
    street: Joi.string(),
    building: Joi.string()
  })
}).unknown(false);

const customerUpdateSchema = Joi.object({
  full_name: Joi.string().min(3),
  contacts: Joi.object({
    email: Joi.string().email(),
    phone: Joi.string()
  }),
  address: Joi.object({
    city: Joi.string(),
    street: Joi.string(),
    building: Joi.string()
  })
}).min(1).unknown(false);

module.exports = { customerCreateSchema, customerUpdateSchema };