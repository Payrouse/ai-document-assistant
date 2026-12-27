
import type { Request, Response } from 'express'
import path from 'path'
import fs from 'fs'
import { extractPdfText } from '../services/pdf.service'
import { generateDocumentAnswer } from '../services/ai.service'

export const chatWithDocument = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { documentId, question } = req.body

    // Validate request data
    if (
      typeof documentId !== 'string' ||
      typeof question !== 'string' ||
      !question.trim()
    ) {
      res.status(400).json({
        success: false,
        message: 'Document ID and question are required',
      })
      return
    }

    if (question.length > 2000) {
      res.status(400).json({
        success: false,
        message: 'Question cannot exceed 2000 characters',
      })
      return
    }

    // Only accept server-generated PDF identifiers
    const validId =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.pdf$/i

    if (!validId.test(documentId)) {
      res.status(400).json({
        success: false,
        message: 'Invalid document ID',
      })
      return
    }

    // Locate the uploaded PDF
    const uploadDirectory = path.resolve(process.cwd(), 'uploads')
    const filePath = path.join(uploadDirectory, documentId)

    if (!fs.existsSync(filePath)) {
      res.status(404).json({
        success: false,
        message: 'Document not found',
      })
      return
    }

    // Extract PDF text
    const extracted = await extractPdfText(filePath)

    if (!extracted.text) {
      res.status(422).json({
        success: false,
        message: 'No readable text found in this PDF',
      })
      return
    }

    // Generate AI response
    const answer = await generateDocumentAnswer(
      question,
      extracted.text,
    )

    res.status(200).json({
      success: true,
      message: 'Answer generated successfully',
      data: {
        documentId,
        question,
        answer,
      },
    })
  } catch (error) {
    console.error('Chat error:', error)

    res.status(502).json({
      success: false,
      message: 'Could not generate an answer. Please try again.',
    })
  }
}
