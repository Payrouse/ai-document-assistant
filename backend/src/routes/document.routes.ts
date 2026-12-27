import { Router } from 'express'

import { upload } from '../config/upload.config'

import {
  uploadDocument,
  getDocumentText,
} from '../controllers/document.controller'

const router = Router()

router.post('/', upload.single('file'), uploadDocument)

router.get('/:id/text', getDocumentText)

export default router