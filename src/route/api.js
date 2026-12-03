import express from 'express'
import { authMiddleware } from '../middleware/auth-middleware.js'
import userController from '../user/user-controller.js'
import contactController from '../contact/contact-controller.js'
import addressController from '../address/address-controller.js'

const apiRouter = new express.Router()
apiRouter.use(authMiddleware)

// users api
apiRouter.get('/api/users/current', userController.get)
apiRouter.patch('/api/users/current', userController.update)
apiRouter.delete('/api/users/logout', userController.logout)

// contact api
apiRouter.post('/api/contacts', contactController.create)
apiRouter.get('/api/contacts/:contactId', contactController.get)
apiRouter.put('/api/contacts/:contactId', contactController.update)
apiRouter.delete('/api/contacts/:contactId', contactController.remove)
apiRouter.get('/api/contacts', contactController.search)

apiRouter.post('/api/contacts/:contactId/addresses', addressController.create)
apiRouter.get('/api/contacts/:contactId/addresses/:addressId', addressController.get)
apiRouter.put('/api/contacts/:contactId/addresses/:addressId', addressController.update)
apiRouter.delete('/api/contacts/:contactId/addresses/:addressId', addressController.remove)
apiRouter.get('/api/contacts/:contactId/addresses', addressController.list)

export { apiRouter }