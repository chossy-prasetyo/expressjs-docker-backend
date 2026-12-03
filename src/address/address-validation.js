import Joi from 'joi'

const createAddressValidation = Joi.object({
  street: Joi.string().max(255).allow(null, '').optional(),
  city: Joi.string().max(100).required(),
  province: Joi.string().max(100).required(),
  country: Joi.string().max(100).required(),
  postal_code: Joi.string().max(10).allow(null, '').optional()
})

const updateAddressValidation = Joi.object({
  id: Joi.number().min(1).positive().required(),
  street: Joi.string().max(255).allow(null, '').optional(),
  city: Joi.string().max(100).required(),
  province: Joi.string().max(100).required(),
  country: Joi.string().max(100).required(),
  postal_code: Joi.string().max(10).allow(null, '').optional()
})

const getAddressValidation = Joi.number().min(1).positive().required()

export { createAddressValidation, getAddressValidation, updateAddressValidation }