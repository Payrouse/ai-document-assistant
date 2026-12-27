import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { randomUUID } from 'crypto'

const uploadPath = path.resolve(process.cwd(), 'uploads')

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, uploadPath)
  },

  filename: (_req, file, callback) => {
    const extension = path.extname(file.originalname)

    callback(null, `${randomUUID()}${extension}`)
  },
})

export const upload = multer({
  storage,

  limits: {
    fileSize: 10 * 1024 * 1024,
  },

  fileFilter: (_req, file, callback) => {
    if (file.mimetype !== 'application/pdf') {
      callback(new Error('Only PDF files are allowed'))
      return
    }

    callback(null, true)
  },
})