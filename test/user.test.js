import supertest from 'supertest'
import bcrypt from 'bcrypt'
import { createTestUser, getTestUser, removeTestUser } from './test-util.js'
import { web } from '../src/app/web.js'

describe('POST /api/users REGISTER', () =>
{
  afterEach(async () => {
    await removeTestUser()
  })


  
  it('should can register new user', async () =>
  {
    const result = await supertest(web).post('/api/users').send({
      username: 'chossy',
      password: 'chossy',
      name: 'Chossy'
    })

    expect(result.status).toBe(201)
    expect(result.body.data.token).toBeDefined()
  })





  it('should reject register user if request is not sent', async () =>
  {
    const result = await supertest(web).post('/api/users')

    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })





  it('should reject register user if request is invalid', async () =>
  {
    const result = await supertest(web).post('/api/users').send({
      username: '',
      password: '',
      name: ''
    })

    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })




  
  it('should reject register user if username already registered', async () =>
  {
    let result = await supertest(web).post('/api/users').send({
      username: 'chossy',
      password: 'chossy',
      name: 'Chossy'
    })

    expect(result.status).toBe(200)
    expect(result.body.data.token).toBeDefined()


    
    result = await supertest(web).post('/api/users').send({
      username: 'chossy',
      password: 'chossy',
      name: 'Chossy'
    })

    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })
})





describe('POST /api/users/login', () =>
{
  beforeEach(async () => {
    await createTestUser()
  })

  afterEach(async () => {
    await removeTestUser()
  })



  it('should can login', async () =>
  {
    const result = await supertest(web).post('/api/users/login').send({
      username: 'chossy',
      password: 'chossy'
    })

    expect(result.status).toBe(200)
    expect(result.body.data.token).toBeDefined()
  })





  it('should reject login if request is not sent', async () =>
  {
    const result = await supertest(web).post('/api/users/login')

    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })





  it('should reject login if request is invalid', async () =>
  {
    const result = await supertest(web).post('/api/users/login').send({
      username: '',
      password: ''
    })

    expect(result.status).toBe(400)
    expect(result.body.errors).toBeDefined()
  })





  it('should reject login if username is wrong', async () =>
  {
    const result = await supertest(web).post('/api/users/login').send({
      username: 'chossyy',
      password: 'chossy'
    })

    expect(result.status).toBe(401)
    expect(result.body.errors).toBeDefined()
  })





  it('should reject login if password is wrong', async () =>
  {
    const result = await supertest(web).post('/api/users/login').send({
      username: 'chossy',
      password: 'chossyy'
    })

    expect(result.status).toBe(401)
    expect(result.body.errors).toBeDefined()
  })
})





describe('GET /api/users/current', () =>
{
  beforeEach(async () => {
    await createTestUser()
  })

  afterEach(async () => {
    await removeTestUser()
  })



  it('should can get current user', async () =>
  {
    const result = await supertest(web).get('/api/users/current').set('Authorization', 'token')

    expect(result.status).toBe(200)
    expect(result.body.data.username).toBe('chossy')
    expect(result.body.data.name).toBe('Chossy')
  })





  it('should reject get current user if token is not sent', async () =>
  {
    const result = await supertest(web).get('/api/users/current')

    expect(result.status).toBe(401)
    expect(result.body.errors).toBeDefined()
  })





  it('should reject get current user if unauthorized', async () =>
  {
    const result = await supertest(web).get('/api/users/current').set('Authorization', 'salah')

    expect(result.status).toBe(401)
    expect(result.body.errors).toBeDefined()
  })
})





describe('PATCH /api/users/current', () =>
{
  beforeEach(async () => {
    await createTestUser()
  })

  afterEach(async () => {
    await removeTestUser()
  })



  it('should can update user', async () =>
  {
    const result = await supertest(web).patch('/api/users/current').set('Authorization', 'token').send({
      name: 'Aulia',
      password: 'aulia'
    })

    expect(result.status).toBe(200)
    expect(result.body.data.username).toBe('chossy')
    expect(result.body.data.name).toBe('Aulia')

    const user = await getTestUser()

    expect(await bcrypt.compare('aulia', user.password)).toBe(true)
  })





  it('should can update name', async () =>
  {
    const result = await supertest(web).patch('/api/users/current').set('Authorization', 'token').send({
      name: 'Aulia'
    })

    expect(result.status).toBe(200)
    expect(result.body.data.username).toBe('chossy')
    expect(result.body.data.name).toBe('Aulia')
  })





  it('should can update password', async () =>
  {
    const result = await supertest(web).patch('/api/users/current').set('Authorization', 'token').send({
      password: 'prasetyo'
    })

    expect(result.status).toBe(200)
    expect(result.body.data.username).toBe('chossy')

    const user = await getTestUser()

    expect(await bcrypt.compare('prasetyo', user.password)).toBe(true)
  })





  it('should reject update user if unauthorized', async () =>
  {
    const result = await supertest(web).patch('/api/users/current').set('Authorization', 'salah')

    expect(result.status).toBe(401)
    expect(result.body.errors).toBeDefined()
  })
})





describe('DELETE /api/users/logout', () =>
{
  beforeEach(async () => {
    await createTestUser()
  })

  afterEach(async () => {
    await removeTestUser()
  })



  it('should can logout', async () =>
  {
    const result = await supertest(web).delete('/api/users/logout').set('Authorization', 'token')

    expect(result.status).toBe(200)
    expect(result.body.data).toBe('OK')

    const user = await getTestUser()
    expect(user.token).toBeNull()
  })





  it('should reject logout if unauthorized', async () =>
  {
    const result = await supertest(web).delete('/api/users/logout').set('Authorization', 'salah')

    expect(result.status).toBe(401)
    expect(result.body.errors).toBeDefined()
  })
})