const Joi = require('joi');

const productCreateSchema = Joi.object({
  name: Joi.string().min(2).required(),
  category: Joi.string().hex().length(24).required(),
  price: Joi.number().min(0).required(),
  stock: Joi.number().min(0).required(),
  description: Joi.string().allow(""),
  attributes: Joi.object({
    weight: Joi.number().min(0),
    manufacturer: Joi.string().allow(""),
    organic: Joi.boolean()
  }).allow(null)
})

const productUpdateSchema = Joi.object({
  name: Joi.string().min(2),
  category: Joi.string().hex().length(24),
  price: Joi.number().min(0),
  stock: Joi.number().min(0),
  description: Joi.string().allow(""),
  attributes: Joi.object({
    weight: Joi.number().min(0),
    manufacturer: Joi.string().allow(""),
    organic: Joi.boolean()
  })
}).min(1);

module.exports = { productCreateSchema, productUpdateSchema };