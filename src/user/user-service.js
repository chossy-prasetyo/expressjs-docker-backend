import bcrypt from 'bcrypt'
import {v4 as uuid} from 'uuid'
import { validate } from '../common/validation.js'
import { getUserValidation, loginUserValidation, registerUserValidation, updateUserValidation } from './user-validation.js'
import { prismaClient } from '../app/database.js'
import { ResponseError } from '../common/response-error.js'

const register = async (request) =>
{
	const user = validate(registerUserValidation, request)

	const countUser = await prismaClient.user.count({
		where: {
			username: user.username
		}
	})

	if (countUser) {
		throw new ResponseError(400, 'Registration failed')
	}

	user.password = await bcrypt.hash(user.password, 10)
	user.token = uuid().toString()

	await prismaClient.user.create({
		data: user
	})

	return { token: user.token }
}





const login = async (request) =>
{
	const loginRequest = validate(loginUserValidation, request)

	const user = await prismaClient.user.findUnique({
		where: {
			username: loginRequest.username
		},
		select: {
			username: true,
			password: true
		}
	})

	if (! user) {
		throw new ResponseError(401, 'Username or password wrong')
	}

	const isPasswordTrue = await bcrypt.compare(loginRequest.password, user.password)

	if (! isPasswordTrue) {
		throw new ResponseError(401, 'Username or password wrong')
	}

	// with uuid in db
	const token = uuid().toString()

	return prismaClient.user.update({
		data: {
			token
		},
		where: {
			username: user.username
		},
		select: {
			token: true
		}
	})
}





const get = async (username) =>
{
	username = validate(getUserValidation, username)

	const user = await prismaClient.user.findUnique({
		where: {
			username
		},
		select: {
			username: true,
			name: true
		}
	})

	if (! user) {
		throw new ResponseError(404, 'User not found')
	}

	return user
}





const update = async (request) =>
{
	const user = validate(updateUserValidation, request)

	const checkUser = await prismaClient.user.count({
		where: {
			username: user.username
		}
	})

	if (! checkUser) {
		throw new ResponseError(404, 'User not found')
	}

	const data = {}
	
	if (user.name) {
		data.name = user.name
	}

	if (user.password) {
		data.password = await bcrypt.hash(user.password, 10)
	}

	return prismaClient.user.update({
		where: {
			username: user.username
		},
		data,
		select: {
			username: true,
			name: true
		}
	})
}





const logout = async (username) =>
{
	username = validate(getUserValidation, username)

	const user = await prismaClient.user.findUnique({
		where: {
			username
		}
	})

	if (! user) {
		throw new ResponseError(404, 'User not found')
	}

	return prismaClient.user.update({
		where: {
			username
		},
		data: {
			token: null
		},
		select: {
			username: true
		}
	})
}

export default { register, login, get, update, logout }