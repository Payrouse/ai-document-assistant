
import { api } from './api'

export interface ChatResponse {
  documentId: string
  question: string
  answer: string
}

interface ChatApiResponse {
  success: boolean
  message: string
  data: ChatResponse
}

export const sendDocumentQuestion = async (
  documentId: string,
  question: string,
): Promise<ChatResponse> => {
  const response = await api.post<ChatApiResponse>('/chat', {
    documentId,
    question,
  })

  return response.data.data
}
