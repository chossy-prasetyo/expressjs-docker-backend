import { prismaClient } from "../app/database.js"
import { ResponseError } from "../common/response-error.js"
import { validate } from "../common/validation.js"
import { createContactValidation, getContactValidation, searchContactValidation, updateContactValidation } from "./contact-validation.js"

const emptyToNull = (value) => (value === '' ? null : value)





const create = async (user, request) =>
{
  const contact = validate(createContactValidation, request)
  contact.username = user.username
  contact.last_name = emptyToNull(contact.last_name)
  contact.email = emptyToNull(contact.email)
  contact.phone = emptyToNull(contact.phone)

  return prismaClient.contact.create({
    data: contact,
    select: {
      id: true,
      first_name: true,
      last_name: true,
      email: true,
      phone: true
    }
  })
}





const get = async (user, contactId) =>
{
  contactId = validate(getContactValidation, contactId)

  const contact = await prismaClient.contact.findFirst({
    where: {
      id: contactId,
      username: user.username
    },
    select: {
      id: true,
      first_name: true,
      last_name: true,
      email: true,
      phone: true
    }
  })

  if (! contact) {
    throw new ResponseError(404, 'Contact not found')
  }

  return contact
}





const update = async (user, request) =>
{
  const contact = validate(updateContactValidation, request)

  const checkContact = await prismaClient.contact.count({
    where: {
      id: contact.id,
      username: user.username
    }
  })

  if (! checkContact) {
    throw new ResponseError(404, 'Contact not found')
  }

  return prismaClient.contact.update({
    where: {
      id: contact.id
    },
    data: {
      first_name: contact.first_name,
      last_name: emptyToNull(contact.last_name),
      email: emptyToNull(contact.email),
      phone: emptyToNull(contact.phone)
    },
    select: {
      id: true,
      first_name: true,
      last_name: true,
      email: true,
      phone: true
    }
  })
}





const remove = async (user, contactId) =>
{
  contactId = validate(getContactValidation, contactId)

  const checkContact = await prismaClient.contact.count({
    where: {
      id: contactId,
      username: user.username
    }
  })

  if (! checkContact) {
    throw new ResponseError(404, 'Contact not found')
  }

  await prismaClient.address.deleteMany({
    where: {
      contact_id: contactId
    }
  })

  return prismaClient.contact.delete({
    where: {
      id: contactId
    }
  })
}





const search = async (user, request) =>
{
  request = validate(searchContactValidation, request)

  // default: page = 1, size = 10
  // skip = (page - 1) * size
  // (1 - 1) * 10 = 0
  // (2 - 1) * 10 = 10

  const skip = (request.page - 1) * request.size
  const filters = []

  filters.push({
    username: user.username
  })



  if (request.name) {
    filters.push({
      OR: [
        {
          first_name: {
            contains: request.name
          }
        },
        {
          last_name: {
            contains: request.name
          }
        }
      ]
    })
  }



  if (request.email) {
    filters.push({
      email: {
        contains: request.email
      }
    })
  }

  if (request.phone) {
    filters.push({
      phone: {
        contains: request.phone
      }
    })
  }


  
  const contacts = await prismaClient.contact.findMany({
    where: {
      AND: filters
    },
    take: request.size,
    skip
  })

  const totalContacts = await prismaClient.contact.count({
    where: {
      AND: filters
    }
  })

  return {
    data: contacts,
    paging: {
      page: request.page,
      size: request.size,
      total_page: Math.ceil(totalContacts / request.size),
      total_item: totalContacts
    }
  }
}

export default { create, get, update, remove, search }