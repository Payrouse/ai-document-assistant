import { Router } from 'express'
import { chatWithDocument } from '../controllers/chat.controller'

const router = Router()

router.post('/', chatWithDocument)

export default router