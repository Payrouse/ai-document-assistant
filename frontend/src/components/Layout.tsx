
import { Outlet } from 'react-router-dom'
import { Search, Bell } from 'lucide-react'
import Sidebar from './Sidebar'

function Layout() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <div className="flex-1 min-w-0">

        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">

          <div className="relative w-full max-w-md">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search documents..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-5 ml-5">
            <button className="text-slate-500 hover:text-blue-600">
              <Bell size={21} />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                LB
              </div>

              <div className="hidden lg:block">
                <p className="text-sm font-semibold text-slate-800">
                  My Account
                </p>
                <p className="text-xs text-slate-500">
                  Personal Workspace
                </p>
              </div>
            </div>
          </div>
        </header>

        <main className="p-8">
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default Layout
