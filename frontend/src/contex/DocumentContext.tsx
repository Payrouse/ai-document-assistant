
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
  type Dispatch,
  type SetStateAction,
} from 'react'

import type { DocumentFile } from '../types/document.types'

interface DocumentContextType {
  documents: DocumentFile[]
  setDocuments: Dispatch<SetStateAction<DocumentFile[]>>
  removeDocument: (id: string) => void
  extractDocument: (id: string, text: string) => void
}

const DocumentContext = createContext<DocumentContextType | undefined>(
  undefined,
)

interface DocumentProviderProps {
  children: ReactNode
}

export function DocumentProvider({ children }: DocumentProviderProps) {
  const [documents, setDocuments] = useState<DocumentFile[]>([])

  const removeDocument = (id: string) => {
    setDocuments((current) =>
      current.filter((document) => document.id !== id),
    )
  }

  // Save extracted PDF text in global state
  const extractDocument = (id: string, text: string) => {
    setDocuments((current) =>
      current.map((document) =>
        document.id === id
          ? { ...document, extractedText: text }
          : document,
      ),
    )
  }

  return (
    <DocumentContext.Provider
      value={{
        documents,
        setDocuments,
        removeDocument,
        extractDocument,
      }}
    >
      {children}
    </DocumentContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDocuments() {
  const context = useContext(DocumentContext)

  if (!context) {
    throw new Error(
      'useDocuments must be used inside a DocumentProvider',
    )
  }

  return context
}
