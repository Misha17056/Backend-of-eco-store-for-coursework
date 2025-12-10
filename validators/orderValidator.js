const Joi = require('joi');

const objectId = Joi.string().hex().length(24);

const orderCreateSchema = Joi.object({
  customer: objectId.required(),
  items: Joi.array().items(
    Joi.object({
      product: objectId.required(),
      quantity: Joi.number().min(1).required()
    })
  ).min(1).required(),
  status: Joi.string().valid('pending', 'payed', 'cancelled', 'shipping', 'delivering', 'done').required()
}).unknown(false);

const orderUpdateSchema = Joi.object({
  status: Joi.string().valid('pending', 'payed', 'cancelled', 'shipping', 'delivering', 'done').required()
}).unknown(false);

module.exports = { orderCreateSchema, orderUpdateSchema };