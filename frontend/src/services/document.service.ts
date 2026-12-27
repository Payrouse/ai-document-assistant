
import { api } from './api'

export interface ExtractedDocument {
  id: string
  text: string
  pages: number
  totalCharacters: number
}

interface UploadDocumentResponse {
  success: boolean
  message: string
  data: {
    id: string
    originalName: string
    size: number
    mimetype: string
  }
}

interface ExtractDocumentResponse {
  success: boolean
  message: string
  data: ExtractedDocument
}

// Upload PDF to backend
export const uploadDocument = async (
  file: File,
  onProgress?: (progress: number) => void,
) => {
  const formData = new FormData()

  formData.append('file', file)

  const response = await api.post<UploadDocumentResponse>(
    '/documents',
    formData,
    {
      onUploadProgress: (event) => {
        if (event.total && onProgress) {
          const progress = Math.round(
            (event.loaded * 100) / event.total,
          )

          onProgress(progress)
        }
      },
    },
  )

  return response.data.data
}

// Extract PDF text from backend
export const extractDocumentText = async (
  documentId: string,
): Promise<ExtractedDocument> => {
  const response = await api.get<ExtractDocumentResponse>(
    `/documents/${encodeURIComponent(documentId)}/text`,
  )

  return response.data.data
}
