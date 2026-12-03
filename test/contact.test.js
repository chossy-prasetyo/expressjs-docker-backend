import supertest from "supertest"
import { createManyTestContacts, createTestContact, createTestUser, getTestContact, removeAllTestContacts, removeTestUser } from "./test-util.js"
import { web } from "../src/app/web.js"

describe('POST /api/contacts', () =>
{
  beforeEach(async () => {
    await createTestUser()
  })

  afterEach(async () => {
    await removeAllTestContacts()
    await removeTestUser()
  })



  test('should can create new contact', async () =>
  {
    const result = await supertest(web).post('/api/contacts').set('Authorization', 'token').send({
                            first_name: 'Chossy',
                            last_name: 'Aulia',
                            email: 'chossy@gmail.com',
                            phone: '123456789098'
                          })

    expect(result.status).toBe(201)
    expect(result.body.data.id).toBeDefined()
    expect(result.body.data.first_name).toBe('Chossy')
    expect(result.body.data.last_name).toBe('Aulia')
    expect(result.body.data.email).toBe('chossy@gmail.com')
    expect(result.body.data.phone).toBe('123456789098')
  })





  test('should reject create contact if request is invalid', async () =>
  {
    const result = await supertest(web).post('/api/contacts').set('Authorization', 'token')

    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })
})





describe('GET /api/contacts/:contactId', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createTestContact()
  })

  afterEach(async () => {
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can get contact', async () =>
  {
    const testContact = await getTestContact()
    const result = await supertest(web).get('/api/contacts/'+testContact.id).set('Authorization', 'token')

    expect(result.status).toBe(200)
    expect(result.body.data.id).toBe(testContact.id)
    expect(result.body.data.first_name).toBe(testContact.first_name)
    expect(result.body.data.last_name).toBe(testContact.last_name)
    expect(result.body.data.email).toBe(testContact.email)
    expect(result.body.data.phone).toBe(testContact.phone)
  })





  it('should reject get contact if not found', async () =>
  {
    const testContact = await getTestContact()
    const result = await supertest(web).get('/api/contacts/' + (testContact.id + 1)).set('Authorization', 'token')

    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })
})





describe('PUT /api/contacts/:contactId', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createTestContact()
  })

  afterEach(async () => {
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can update contact', async () =>
  {
    const testContact = await getTestContact()

    const result = await supertest(web).put('/api/contacts/'+testContact.id).set('Authorization', 'token').send({
                            first_name: 'Aulia',
                            last_name: 'Chossy',
                            email: 'aulia@gmail.com',
                            phone: '098765432123'
                          })

    expect(result.status).toBe(200)
    expect(result.body.data.id).toBe(testContact.id)
    expect(result.body.data.first_name).toBe('Aulia')
    expect(result.body.data.last_name).toBe('Chossy')
    expect(result.body.data.email).toBe('aulia@gmail.com')
    expect(result.body.data.phone).toBe('098765432123')
  })





  it('should reject update contact if request is invalid', async () =>
  {
    const testContact = await getTestContact()
    const result = await supertest(web).put('/api/contacts/'+testContact.id).set('Authorization', 'token')

    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })





  it('should reject update contact if contact not found', async () =>
  {
    const testContact = await getTestContact()

    const result = await supertest(web).put('/api/contacts/' + (testContact.id + 1)).set('Authorization', 'token').send({
                            first_name: 'Aulia',
                            last_name: 'Chossy',
                            email: 'aulia@gmail.com',
                            phone: '098765432123'
                          })

    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })
})





describe('DELETE /api/contacts/:contactId', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createTestContact()
  })

  afterEach(async () => {
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can delete contact', async () =>
  {
    let testContact = await getTestContact()
    const result = await supertest(web).delete('/api/contacts/'+testContact.id).set('Authorization', 'token')

    expect(result.status).toBe(200)
    expect(result.body.data).toBe('OK')

    testContact = await getTestContact()

    expect(testContact).toBeNull()
  })





  it('should reject delete contact if contact not found', async () =>
  {
    let testContact = await getTestContact()
    const result = await supertest(web).delete('/api/contacts/' + (testContact.id + 1)).set('Authorization', 'token')

    expect(result.status).toBe(404)
    expect(result.body.errors).toBeDefined()
  })
})





describe('GET /api/contacts SEARCH', () =>
{
  beforeEach(async () => {
    await createTestUser()
    await createManyTestContacts()
  })

  afterEach(async () => {
    await removeAllTestContacts()
    await removeTestUser()
  })



  it('should can search contacts without parameter', async () =>
  {
    const result = await supertest(web).get('/api/contacts').set('Authorization', 'token')

    expect(result.status).toBe(200)
    expect(result.body.data.length).toBe(10)
    expect(result.body.paging.page).toBe(1)
    expect(result.body.paging.total_page).toBe(2)
    expect(result.body.paging.total_item).toBe(15)
  })





  it('should can search contacts page 2', async () =>
  {
    const result = await supertest(web).get('/api/contacts').set('Authorization', 'token').query({ page: 2 })

    expect(result.status).toBe(200)
    expect(result.body.data.length).toBe(5)
    expect(result.body.paging.page).toBe(2)
    expect(result.body.paging.total_page).toBe(2)
    expect(result.body.paging.total_item).toBe(15)
  })





  it('should can search contacts by name', async () =>
  {
    const result = await supertest(web).get('/api/contacts').set('Authorization', 'token').query({ name: 'Chossy 1' })

    expect(result.status).toBe(200)
    expect(result.body.data.length).toBe(7)
    expect(result.body.paging.page).toBe(1)
    expect(result.body.paging.total_page).toBe(1)
    expect(result.body.paging.total_item).toBe(7)
  })





  it('should can search contacts by email', async () =>
  {
    const result = await supertest(web).get('/api/contacts').set('Authorization', 'token').query({ email: 'chossy1' })

    expect(result.status).toBe(200)
    expect(result.body.data.length).toBe(7)
    expect(result.body.paging.page).toBe(1)
    expect(result.body.paging.total_page).toBe(1)
    expect(result.body.paging.total_item).toBe(7)
  })





  it('should can search contacts by phone', async () =>
  {
    const result = await supertest(web).get('/api/contacts').set('Authorization', 'token').query({ phone: '12345678901' })

    expect(result.status).toBe(200)
    expect(result.body.data.length).toBe(7)
    expect(result.body.paging.page).toBe(1)
    expect(result.body.paging.total_page).toBe(1)
    expect(result.body.paging.total_item).toBe(7)
  })
})