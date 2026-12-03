
import {
  FileText,
  MessageSquare,
  Upload,
  Clock,
  MoreHorizontal,
  File,
  FileSpreadsheet,
  FileImage,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const stats = [
  {
    title: 'Total Documents',
    value: '24',
    description: 'Documents uploaded',
    icon: FileText,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Conversations',
    value: '18',
    description: 'AI conversations',
    icon: MessageSquare,
    color: 'bg-violet-50 text-violet-600',
  },
  {
    title: 'Uploaded Today',
    value: '05',
    description: 'New documents',
    icon: Upload,
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    title: 'Processing',
    value: '02',
    description: 'Being analyzed',
    icon: Clock,
    color: 'bg-amber-50 text-amber-600',
  },
]

const documents = [
  {
    name: 'Annual Financial Report 2026',
    type: 'PDF Document',
    size: '2.4 MB',
    date: 'Dec 03, 2026',
    status: 'Completed',
    icon: FileText,
    color: 'text-red-500 bg-red-50',
  },
  {
    name: 'Software Architecture Guide',
    type: 'PDF Document',
    size: '1.8 MB',
    date: 'Dec 02, 2026',
    status: 'Completed',
    icon: File,
    color: 'text-blue-500 bg-blue-50',
  },
  {
    name: 'Project Requirements',
    type: 'PDF Document',
    size: '850 KB',
    date: 'Dec 02, 2026',
    status: 'Processing',
    icon: FileSpreadsheet,
    color: 'text-emerald-500 bg-emerald-50',
  },
  {
    name: 'Research Documentation',
    type: 'PDF Document',
    size: '3.2 MB',
    date: 'Dec 01, 2026',
    status: 'Completed',
    icon: FileImage,
    color: 'text-violet-500 bg-violet-50',
  },
]

function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">

      {/* Welcome */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div>
          <p className="text-sm text-blue-600 font-semibold mb-2">
            YOUR WORKSPACE
          </p>

          <h1 className="text-3xl font-bold text-slate-900">
            Welcome back!
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your documents and explore insights with AI.
          </p>
        </div>

        <Link
          to="/upload"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition shadow-lg shadow-blue-100"
        >
          <Upload size={18} />
          Upload PDF
        </Link>
      </section>

      {/* AI Banner */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-6 md:p-8 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div className="flex items-start gap-4">
          <div className="bg-white/15 p-3 rounded-xl">
            <Sparkles size={26} />
          </div>

          <div>
            <h2 className="text-lg font-bold">
              Your documents, powered by AI
            </h2>

            <p className="text-blue-100 text-sm mt-2 max-w-xl">
              Upload your PDF documents and get answers, summaries
              and insights in seconds.
            </p>
          </div>
        </div>

        <Link
          to="/chat"
          className="bg-white text-blue-700 px-5 py-3 rounded-xl text-sm font-semibold hover:bg-blue-50 transition whitespace-nowrap"
        >
          Start chatting
          <ArrowUpRight size={16} className="inline ml-2" />
        </Link>
      </section>

      {/* Statistics */}
      <section>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-slate-900">
            Overview
          </h2>

          <span className="text-xs text-slate-400">
            Sample statistics
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <div
                key={stat.title}
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between">
                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    <Icon size={22} />
                  </div>

                  <button className="text-slate-400">
                    <MoreHorizontal size={21} />
                  </button>
                </div>

                <h3 className="text-3xl font-bold text-slate-900 mt-5">
                  {stat.value}
                </h3>

                <p className="text-sm font-medium text-slate-700 mt-1">
                  {stat.title}
                </p>

                <p className="text-xs text-slate-400 mt-2">
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Recent Documents */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-6 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent Documents
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Your recently uploaded files
            </p>
          </div>

          <Link
            to="/upload"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View all documents
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[700px]">

            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Document</th>
                <th className="px-6 py-4 font-semibold">Size</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {documents.map((doc) => {
                const Icon = doc.icon

                return (
                  <tr
                    key={doc.name}
                    className="hover:bg-slate-50 transition"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`p-3 rounded-xl ${doc.color}`}>
                          <Icon size={20} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {doc.name}
                          </p>

                          <p className="text-xs text-slate-400 mt-1">
                            {doc.type}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      {doc.size}
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      {doc.date}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                          doc.status === 'Completed'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-current" />
                        {doc.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <Link
                        to="/chat"
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Open
                      </Link>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

      </section>

      <footer className="text-center text-xs text-slate-400 py-3">
        DocuMind AI · Intelligent Document Management
      </footer>

    </div>
  )
}

export default Dashboard
