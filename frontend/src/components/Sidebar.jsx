import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/app/dashboard", icon: "📊" },
  { label: "Leads", path: "/app/leads", icon: "📋" },
  { label: "Students", path: "/app/students", icon: "👥" },
  { label: "Fees", path: "/app/fees", icon: "💳" },
  { label: "Attendance", path: "/app/attendance", icon: "📝" },
  { label: "Notifications", path: "/app/notifications", icon: "🔔" },
  { label: "Settings", path: "/app/settings", icon: "⚙️" }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-30 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside
        className={`fixed z-40 h-screen w-72 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-slate-100 shadow-large transition-transform duration-300 lg:static lg:translate-x-0 overflow-y-auto flex flex-col ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-slate-700/50 bg-gradient-to-b from-slate-900 to-slate-900/80 backdrop-blur px-6 py-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">LC</span>
            </div>
            <div>
              <p className="text-sm font-bold text-white">Launch Canvas</p>
              <p className="text-xs text-slate-400">v1.0</p>
            </div>
          </div>
          <div className="mt-4 p-3 rounded-lg bg-brand-500/10 border border-brand-500/20">
            <p className="text-xs font-semibold text-brand-200">Institute</p>
            <h2 className="text-sm font-bold text-white mt-1">Bright Future Academy</h2>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`
              }
              onClick={onClose}
            >
              <span className={`text-lg transition-transform duration-200 group-hover:scale-110 ${
                item.path.includes('dashboard') && window.location.href.includes('dashboard') ? 'scale-110' : ''
              }`}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-700/50 p-4 bg-slate-900/50">
          <p className="text-xs text-slate-400 text-center">
            © 2026 Launch Canvas • All rights reserved
          </p>
        </div>
      </aside>
    </>
  );
}
