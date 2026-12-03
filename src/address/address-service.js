import { prismaClient } from "../app/database.js"
import { ResponseError } from "../common/response-error.js"
import { createAddressValidation, getAddressValidation, updateAddressValidation } from "./address-validation.js"
import { getContactValidation } from "../contact/contact-validation.js"
import { validate } from "../common/validation.js"

const emptyToNull = (value) => (value === '' ? null : value)

const checkContactMustExists = async (user, contactId) =>
{
  contactId = validate(getContactValidation, contactId)

  const checkContact = await prismaClient.contact.count({
    where: {
      username: user.username,
      id: contactId
    }
  })

  if (! checkContact) {
    throw new ResponseError(404, 'Contact not found')
  }

  return contactId
}





const create = async (user, contactId, request) =>
{
  contactId = await checkContactMustExists(user, contactId)

  const address = validate(createAddressValidation, request)
  address.contact_id = contactId
  address.street = emptyToNull(address.street)
  address.postal_code = emptyToNull(address.postal_code)

  return prismaClient.address.create({
    data: address,
    select: {
      id: true,
      street: true,
      city: true,
      province: true,
      country: true,
      postal_code: true
    }
  })
}





const get = async (user, contactId, addressId) =>
{
  contactId = await checkContactMustExists(user, contactId)
  addressId = validate(getAddressValidation, addressId)

  const address = await prismaClient.address.findFirst({
    where: {
      contact_id: contactId,
      id: addressId
    },
    select: {
      id: true,
      street: true,
      city: true,
      province: true,
      country: true,
      postal_code: true
    }
  })

  if (! address) {
    throw new ResponseError(404, 'Address not found')
  }

  return address
}





const update = async (user, contactId, request) =>
{
  contactId = await checkContactMustExists(user, contactId)
  const address = validate(updateAddressValidation, request)

  const checkAddress = await prismaClient.address.count({
    where: {
      contact_id: contactId,
      id: address.id
    }
  })

  if (! checkAddress) {
    throw new ResponseError(404, 'Address not found')
  }

  return prismaClient.address.update({
    where: {
      id: address.id
    },
    data: {
      street: emptyToNull(address.street),
      city: address.city,
      province: address.province,
      country: address.country,
      postal_code: emptyToNull(address.postal_code)
    },
    select: {
      id: true,
      street: true,
      city: true,
      province: true,
      country: true,
      postal_code: true
    }
  })
}





const remove = async (user, contactId, addressId) =>
{
  contactId = await checkContactMustExists(user, contactId)
  addressId = validate(getAddressValidation, addressId)

  const checkAddress = await prismaClient.address.count({
    where: {
      contact_id: contactId,
      id: addressId
    }
  })

  if (! checkAddress) {
    throw new ResponseError(404, 'Address not found')
  }

  return prismaClient.address.delete({
    where: {
      id: addressId
    }
  })
}





const list = async (user, contactId) =>
{
  contactId = await checkContactMustExists(user, contactId)

  return prismaClient.address.findMany({
    where: {
      contact_id: contactId
    },
    select: {
      id: true,
      street: true,
      city: true,
      province: true,
      country: true,
      postal_code: true
    },
    orderBy: [
      { id: 'desc' }
    ]
  })
}

export default { create, get, update, remove, list }