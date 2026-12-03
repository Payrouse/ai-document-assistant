
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Upload,
  MessageSquare,
  History,
  FileText,
  Settings,
  HelpCircle,
  Sparkles,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Upload Documents', path: '/upload', icon: Upload },
  { name: 'Chat with Documents', path: '/chat', icon: MessageSquare },
  { name: 'History', path: '/history', icon: History },
]

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col p-5 shrink-0">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-12">
        <div className="bg-blue-600 p-2.5 rounded-xl">
          <FileText size={23} />
        </div>

        <div>
          <h1 className="font-bold text-lg">DocuMind AI</h1>
          <p className="text-xs text-slate-400">Document Assistant</p>
        </div>
      </div>

      {/* Menu */}
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
        Workspace
      </p>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          )
        })}
      </nav>

      {/* AI Plan */}
      <div className="mt-10 bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-blue-400 mb-2">
          <Sparkles size={17} />
          <span className="text-sm font-semibold">AI Assistant</span>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed">
          Upload your documents and start asking questions with AI.
        </p>

        <NavLink
          to="/upload"
          className="block text-center bg-blue-600 hover:bg-blue-500 rounded-lg py-2 mt-4 text-xs font-semibold transition"
        >
          Upload a document
        </NavLink>
      </div>

      {/* Bottom menu */}
      <div className="mt-auto pt-6">
        <button className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-3 text-sm w-full">
          <HelpCircle size={19} />
          Help Center
        </button>

        <button className="flex items-center gap-3 text-slate-400 hover:text-white px-3 py-3 text-sm w-full">
          <Settings size={19} />
          Settings
        </button>

        <div className="border-t border-slate-800 mt-4 pt-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold">
            LB
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold">My Workspace</p>
            <p className="text-xs text-slate-500">Free Plan</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
