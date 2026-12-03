
import {
  FileText,
  Trash2,
  CheckCircle2,
  Clock,
  LoaderCircle,
  AlertCircle,
} from 'lucide-react'

import type { DocumentFile } from '../types/document.types'

interface Props {
  document: DocumentFile
  onRemove: (id: string) => void
}

function DocumentCard({ document, onRemove }: Props) {
  const formatSize = (bytes: number) => {
    return bytes < 1024 * 1024
      ? `${(bytes / 1024).toFixed(1)} KB`
      : `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  }

  const statusConfig = {
    pending: {
      label: 'Pending',
      color: 'bg-slate-100 text-slate-600',
      icon: Clock,
    },
    uploading: {
      label: 'Uploading',
      color: 'bg-blue-50 text-blue-600',
      icon: LoaderCircle,
    },
    processing: {
      label: 'Processing',
      color: 'bg-amber-50 text-amber-700',
      icon: LoaderCircle,
    },
    completed: {
      label: 'Completed',
      color: 'bg-emerald-50 text-emerald-700',
      icon: CheckCircle2,
    },
    error: {
      label: 'Error',
      color: 'bg-red-50 text-red-600',
      icon: AlertCircle,
    },
  }

  const status = statusConfig[document.status]
  const StatusIcon = status.icon

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div className="flex items-center gap-4">

        <div className="bg-red-50 text-red-500 p-3 rounded-xl">
          <FileText size={25} />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm text-slate-800 truncate">
            {document.name}
          </h3>

          <p className="text-xs text-slate-400 mt-1">
            {formatSize(document.size)}
          </p>
        </div>

        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${status.color}`}>
          <StatusIcon
            size={14}
            className={
              document.status === 'uploading' ||
              document.status === 'processing'
                ? 'animate-spin'
                : ''
            }
          />
          {status.label}
        </div>

        <button
          onClick={() => onRemove(document.id)}
          disabled={
            document.status === 'uploading' ||
            document.status === 'processing'
          }
          className="text-slate-400 hover:text-red-500 disabled:opacity-30"
          title="Remove document"
        >
          <Trash2 size={18} />
        </button>
      </div>

      {(document.status === 'uploading' ||
        document.status === 'processing') && (
        <div className="mt-4">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-slate-500">
              {document.status === 'uploading'
                ? 'Uploading file...'
                : 'Analyzing document...'}
            </span>

            <span className="font-semibold text-blue-600">
              {document.progress}%
            </span>
          </div>

          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${document.progress}%` }}
            />
          </div>
        </div>
      )}

      {document.error && (
        <p className="text-xs text-red-600 mt-3">
          {document.error}
        </p>
      )}
    </div>
  )
}

export default DocumentCard
