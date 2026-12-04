
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import Dashboard from './pages/Dashboard'
import UploadDocuments from './pages/UploadDocuments'
import ChatDocuments from './pages/ChatDocuments'
import History from './pages/History'
import Layout from './components/Layout'

import { DocumentProvider } from './contex/DocumentContext'

function App() {
  return (
    <DocumentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="upload" element={<UploadDocuments />} />
            <Route path="chat" element={<ChatDocuments />} />
            <Route path="history" element={<History />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DocumentProvider>
  )
}

export default App
