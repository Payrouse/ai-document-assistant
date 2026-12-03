
import { History as HistoryIcon } from 'lucide-react'

function History() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Conversation History</h1>
        <p className="text-slate-500 mt-2">
          Access your previous AI conversations.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
        <HistoryIcon size={45} className="mx-auto text-blue-600" />

        <h2 className="text-xl font-semibold mt-4">
          No conversations yet
        </h2>

        <p className="text-slate-500 mt-2">
          Your previous conversations will appear here.
        </p>
      </div>
    </div>
  )
}

export default History
