
import fs from 'fs'
import pdf from 'pdf-parse'

export interface ExtractedPdf {
  text: string
  pages: number
  totalCharacters: number
}

export const extractPdfText = async (
  filePath: string,
): Promise<ExtractedPdf> => {
  const fileBuffer = await fs.promises.readFile(filePath)

  const result = await pdf(fileBuffer)

  return {
    text: result.text.trim(),
    pages: result.numpages,
    totalCharacters: result.text.trim().length,
  }
}
