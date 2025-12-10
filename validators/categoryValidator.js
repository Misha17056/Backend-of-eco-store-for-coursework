const Joi = require('joi');

const categoryCreateSchema = Joi.object({
  name: Joi.string()
}).unknown(false);

const categoryUpdateSchema = Joi.object({
  name: Joi.string()
}).min(1).unknown(false);

module.exports = { categoryCreateSchema, categoryUpdateSchema };