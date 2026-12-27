import type { Request, Response } from 'express'
import path from 'path'
import fs from 'fs'
import { extractPdfText } from '../services/pdf.service'

export const uploadDocument = (
  req: Request,
  res: Response,
) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: 'No document uploaded',
    })
  }

  return res.status(201).json({
    success: true,
    message: 'Document uploaded successfully',

    data: {
      id: req.file.filename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimetype: req.file.mimetype,
    },
  })
}


export const getDocumentText = async (
  req: Request,
  res: Response,
) => {
  try {
    const id = Array.isArray(req.params.id)
  ? req.params.id[0]
  : req.params.id

if (!id) {
  return res.status(400).json({
    success: false,
    message: 'Document ID is required',
  })
}

    // Solo aceptamos identificadores UUID generados por el servidor.
    const validId =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$/i

    if (!validId.test(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid document ID',
      })
    }

    const uploadDirectory = path.resolve(
      process.cwd(),
      'uploads',
    )

    const filePath = path.join(uploadDirectory, id)

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: 'Document not found',
      })
    }

    const extracted = await extractPdfText(filePath)

    if (!extracted.text) {
      return res.status(422).json({
        success: false,
        message: 'No readable text found in this PDF',
      })
    }

    return res.status(200).json({
      success: true,
      message: 'PDF text extracted successfully',
      data: {
        id,
        text: extracted.text,
        pages: extracted.pages,
        totalCharacters: extracted.totalCharacters,
      },
    })
  } catch (error) {
    console.error('PDF extraction error:', error)

    return res.status(500).json({
      success: false,
      message: 'Could not extract PDF text',
    })
  }
}


