
import { MessageSquare, Send } from 'lucide-react'

function ChatDocuments() {
  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Chat with Documents</h1>
        <p className="text-slate-500 mt-2">
          Ask questions about your uploaded documents.
        </p>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-2xl flex flex-col items-center justify-center">
        <MessageSquare size={48} className="text-blue-600" />

        <h2 className="font-semibold text-xl mt-4">
          Start a conversation
        </h2>

        <p className="text-slate-500 mt-2">
          Select a document to start asking questions.
        </p>
      </div>

      <div className="flex gap-3 mt-5">
        <input
          type="text"
          placeholder="Ask something about your document..."
          disabled
          className="flex-1 bg-white border border-slate-200 rounded-xl px-5 py-4"
        />

        <button
          disabled
          className="bg-blue-600 text-white px-5 rounded-xl opacity-50"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  )
}

export default ChatDocuments
