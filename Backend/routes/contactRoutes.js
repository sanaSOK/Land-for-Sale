import { Router } from 'express'
import {
  submitContact,
  getMessages,
  deleteMessage,
} from '../controllers/contactController.js'

const router = Router()

// POST /api/contact      — submit contact form
// GET  /api/contact      — get all messages (admin)
// DEL  /api/contact/:id  — delete a message (admin)

router.route('/')
  .post(submitContact)
  .get(getMessages)

router.delete('/:id', deleteMessage)

export default router
