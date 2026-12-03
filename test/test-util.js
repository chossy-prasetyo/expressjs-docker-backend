import bcrypt from 'bcrypt'
import { prismaClient } from '../src/app/database.js'

export const removeTestUser = async () =>
{
  await prismaClient.user.deleteMany({
    where: {
      username: 'chossy'
    }
  })
}



export const createTestUser = async () =>
{
  await prismaClient.user.create({
    data: {
      username: 'chossy',
      password: await bcrypt.hash('chossy', 10),
      name: 'Chossy',
      token: 'token'
    }
  })
}



export const getTestUser = async () =>
{
  return prismaClient.user.findUnique({
    where: {
      username: 'chossy'
    }
  })
}



export const removeAllTestContacts = async () =>
{
  await prismaClient.contact.deleteMany({
    where: {
      username: 'chossy'
    }
  })
}



export const createTestContact = async () =>
{
  await prismaClient.contact.create({
    data: {
      username: 'chossy',
      first_name: 'Chossy',
      last_name: 'Aulia',
      email: 'chossy@gmail.com',
      phone: '123456789098'
    }
  })
}



export const createManyTestContacts = async () =>
{
  for (let i = 1; i <= 15; i++)
  {    
    await prismaClient.contact.create({
      data: {
        username: 'chossy',
        first_name: `Chossy ${i}`,
        last_name: `Aulia ${i}`,
        email: `chossy${i}@gmail.com`,
        phone: `1234567890${i}`
      }
    })
  }
}



export const getTestContact = async () =>
{
  return prismaClient.contact.findFirst({
    where: {
      username: 'chossy'
    }
  })
}



export const removeAllTestAddresses = async () =>
{
  await prismaClient.address.deleteMany({
    where: {
      contact: {
        username: 'chossy'
      }
    }
  })
}



export const createTestAddress = async () =>
{
  const contact = await getTestContact()

  await prismaClient.address.create({
    data: {
      contact_id: contact.id,
      street: 'Jl. Muara Bangkahulu',
      city: 'Bengkulu',
      province: 'Bengkulu',
      country: 'Indonesia',
      postal_code: '123456'
    }
  })
}



export const getTestAddress = async () =>
{
  return prismaClient.address.findFirst({
    where: {
      contact: {
        username: 'chossy'
      }
    }
  })
}
