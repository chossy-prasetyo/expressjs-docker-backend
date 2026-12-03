import supertest from "supertest"
import { web } from "../src/app/web.js"
import { createTestAddress, createTestContact, createTestUser, getTestAddress, getTestContact, removeAllTestAddresses, removeAllTestContacts, removeTestUser } from "./test-util.js"

describe('POST /api/contacts/:contactId/addresses', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createTestContact()
  })

  afterEach(async () => {
    await removeAllTestAddresses()
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can create new address', async () =>
  {
    const testContact = await getTestContact()

    const result = await supertest(web).post('/api/contacts/'+testContact.id+'/addresses').set('Authorization', 'token').send({
      street: 'Jl. Muara Bangkahulu',
      city: 'Bengkulu',
      province: 'Bengkulu',
      country: 'Indonesia',
      postal_code: '123456'
    })

    expect(result.status).toBe(201)
    expect(result.body.data.id).toBeDefined()
    expect(result.body.data.street).toBe('Jl. Muara Bangkahulu')
    expect(result.body.data.city).toBe('Bengkulu')
    expect(result.body.data.province).toBe('Bengkulu')
    expect(result.body.data.country).toBe('Indonesia')
    expect(result.body.data.postal_code).toBe('123456')
  })





  it('should reject create address if request is invalid', async () =>
  {
    const testContact = await getTestContact()

    const result = await supertest(web).post('/api/contacts/'+testContact.id+'/addresses').set('Authorization', 'token')

    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })





  it('should reject create address if contact not found', async () =>
  {
    const testContact = await getTestContact()

    const result = await supertest(web).post('/api/contacts/'+(testContact.id+1)+'/addresses').set('Authorization', 'token').send({
      street: 'Jl. Muara Bangkahulu',
      city: 'Bengkulu',
      province: 'Bengkulu',
      country: 'Indonesia',
      postal_code: '123456'
    })

    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })
})





describe('GET /api/contacts/:contactId/addresses/:addressId', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createTestContact()
    await createTestAddress()
  })

  afterEach(async () => {
    await removeAllTestAddresses()
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can get address', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web).get('/api/contacts/'+testContact.id+'/addresses/'+testAddress.id).set('Authorization', 'token')

    expect(result.status).toBe(200)
    expect(result.body.data.id).toBe(testAddress.id)
    expect(result.body.data.street).toBe('Jl. Muara Bangkahulu')
    expect(result.body.data.city).toBe('Bengkulu')
    expect(result.body.data.province).toBe('Bengkulu')
    expect(result.body.data.country).toBe('Indonesia')
    expect(result.body.data.postal_code).toBe('123456')
  })





  it('should reject get address if contact not found', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web).get('/api/contacts/'+(testContact.id+1)+'/addresses/'+testAddress.id).set('Authorization', 'token')

    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })





  it('should reject get address if address not found', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web).get('/api/contacts/'+testContact.id+'/addresses/'+(testAddress.id+1)).set('Authorization', 'token')

    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })
})





describe('PUT /api/contacts/:contactId/addresses/:addressId', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createTestContact()
    await createTestAddress()
  })

  afterEach(async () => {
    await removeAllTestAddresses()
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can update address', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web)
      .put('/api/contacts/'+testContact.id+'/addresses/'+testAddress.id)
      .set('Authorization', 'token')
      .send({
        street: 'Jl. Padang Harapan',
        city: 'Curup',
        province: 'Bengkulu',
        country: 'Indonesia',
        postal_code: '654321'
      })
    
    expect(result.status).toBe(200)
    expect(result.body.data.id).toBe(testAddress.id)
    expect(result.body.data.street).toBe('Jl. Padang Harapan')
    expect(result.body.data.city).toBe('Curup')
    expect(result.body.data.province).toBe('Bengkulu')
    expect(result.body.data.country).toBe('Indonesia')
    expect(result.body.data.postal_code).toBe('654321')
  })



  it('should reject update address if request is invalid', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web)
      .put('/api/contacts/'+testContact.id+'/addresses/'+testAddress.id)
      .set('Authorization', 'token')
    
    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })



  it('should reject update address if contact not found', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web)
      .put('/api/contacts/'+(testContact.id+1)+'/addresses/'+testAddress.id)
      .set('Authorization', 'token')
      .send({
        street: 'Jl. Padang Harapan',
        city: 'Curup',
        province: 'Bengkulu',
        country: 'Indonesia',
        postal_code: '654321'
      })
    
    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })



  it('should reject update address if address not found', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web)
      .put('/api/contacts/'+testContact.id+'/addresses/'+(testAddress.id+1))
      .set('Authorization', 'token')
      .send({
        street: 'Jl. Padang Harapan',
        city: 'Curup',
        province: 'Bengkulu',
        country: 'Indonesia',
        postal_code: '654321'
      })
    
    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })
})





describe('DELETE /api/contacts/:contactId/addresses/:addressId', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createTestContact()
    await createTestAddress()
  })

  afterEach(async () => {
    await removeAllTestAddresses()
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can remove address', async () =>
  {
    const testContact = await getTestContact()
    let testAddress = await getTestAddress()

    const result = await supertest(web).delete('/api/contacts/'+testContact.id+'/addresses/'+testAddress.id).set('Authorization', 'token')
    
    expect(result.status).toBe(200)
    expect(result.body.data).toBe('OK')

    testAddress = await getTestAddress()

    expect(testAddress).toBeNull()
  })





  it('should reject remove address if contact not found', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web).delete('/api/contacts/'+(testContact.id+1)+'/addresses/'+testAddress.id).set('Authorization', 'token')
    
    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })




  
  it('should reject remove address if address not found', async () =>
  {
    const testContact = await getTestContact()
    const testAddress = await getTestAddress()

    const result = await supertest(web).delete('/api/contacts/'+testContact.id+'/addresses/'+(testAddress.id+1)).set('Authorization', 'token')
    
    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })
})





describe('GET /api/contacts/:contactId/addresses LIST', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createTestContact()
    await createTestAddress()
  })

  afterEach(async () => {
    await removeAllTestAddresses()
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can get addresses', async () =>
  {
    const testContact = await getTestContact()

    const result = await supertest(web).get('/api/contacts/'+testContact.id+'/addresses').set('Authorization', 'token')

    expect(result.status).toBe(200)
    expect(result.body.data.length).toBe(1)
  })





  it('should reject get addresses if contact not found', async () =>
  {
    const testContact = await getTestContact()

    const result = await supertest(web).get('/api/contacts/'+(testContact.id+1)+'/addresses').set('Authorization', 'token')

    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })
})