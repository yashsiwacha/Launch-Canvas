import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", path: "/app/dashboard" },
  { label: "Leads", path: "/app/leads" },
  { label: "Students", path: "/app/students" },
  { label: "Fees", path: "/app/fees" },
  { label: "Attendance", path: "/app/attendance" },
  { label: "Notifications", path: "/app/notifications" },
  { label: "Settings", path: "/app/settings" }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-900/40 transition lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed z-40 h-full w-72 bg-slate-900 text-slate-100 shadow-soft transition-transform lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-slate-700 px-6 py-5">
          <p className="text-xs uppercase tracking-wider text-slate-400">Institute</p>
          <h1 className="mt-1 text-xl font-bold">Bright Future Academy</h1>
        </div>
        <nav className="space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-brand-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
              onClick={onClose}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
