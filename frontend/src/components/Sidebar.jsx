import { NavLink, useLocation } from "react-router-dom";

// Role-gated nav items
const ALL_NAV = [
  { label: "Dashboard",     path: "/manage/dashboard",     icon: "📊", roles: ["ADMIN","STAFF","TEACHER","STUDENT","ACCOUNTANT"] },
  { label: "Leads",         path: "/manage/leads",         icon: "📋", roles: ["ADMIN","STAFF"] },
  { label: "Students",      path: "/manage/students",      icon: "👥", roles: ["ADMIN","STAFF","TEACHER"] },
  { label: "Fees",          path: "/manage/fees",          icon: "💳", roles: ["ADMIN","ACCOUNTANT","STAFF"] },
  { label: "Salaries",      path: "/manage/salaries",      icon: "💼", roles: ["ADMIN","ACCOUNTANT","STAFF"] },
  { label: "Attendance",    path: "/manage/attendance",    icon: "📝", roles: ["ADMIN","STAFF","TEACHER","STUDENT"], badge: "Today" },
  { label: "Assignments",   path: "/manage/assignments",   icon: "📚", roles: ["ADMIN","TEACHER","STUDENT","STAFF"] },
  { label: "Timetable",     path: "/manage/timetable",     icon: "🗓️",  roles: ["ADMIN","STAFF","TEACHER","STUDENT"] },
  { label: "Batch → Teacher", path: "/manage/batch-teachers", icon: "👨‍🏫", roles: ["ADMIN","STAFF"] },
  { label: "Notifications", path: "/manage/notifications", icon: "🔔", roles: ["ADMIN","STAFF","TEACHER","STUDENT"] },
  { label: "Settings",      path: "/manage/settings",      icon: "⚙️",  roles: ["ADMIN","STAFF"] },
];

export default function Sidebar({ open, onClose }) {
  const location = useLocation();
  const role = localStorage.getItem("user_role") || "ADMIN";
  const navItems = ALL_NAV.filter((item) => item.roles.includes(role));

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
              <span className="text-white font-bold text-lg">CO</span>
            </div>
            <div>
              <p className="text-sm font-bold text-white">CoachingOS</p>
              <p className="text-xs text-slate-400">Control Panel v1.0</p>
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
              <span className="text-lg transition-transform duration-200 group-hover:scale-110">
                {item.icon}
              </span>
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  location.pathname.includes("attendance")
                    ? "bg-white/20 text-white"
                    : "bg-emerald-500/20 text-emerald-300"
                }`}>
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-slate-700/50 p-4 bg-slate-900/50 space-y-2">
          <div className="flex items-center gap-2 px-2">
            <div className="h-7 w-7 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
              {(localStorage.getItem("user_name") || "?").charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{localStorage.getItem("user_name") || "User"}</p>
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                role === "ADMIN" ? "bg-purple-500/30 text-purple-300" :
                role === "TEACHER" ? "bg-blue-500/30 text-blue-300" :
                role === "STUDENT" ? "bg-emerald-500/30 text-emerald-300" :
                "bg-slate-500/30 text-slate-300"
              }`}>{role}</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 text-center">© 2026 CoachingOS</p>
        </div>
      </aside>
    </>
  );
}
