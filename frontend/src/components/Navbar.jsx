import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function Navbar({ onOpenMenu, onLogout }) {
  const { userName, userRole } = useContext(AppContext);
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(t);
  }, []);

  const dateStr = now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const displayName = userName || "User";
  const roleLabel = useMemo(() => {
    const labels = {
      ADMIN: "Admin",
      STAFF: "Staff",
      ACCOUNTANT: "Accounts",
      TEACHER: "Teacher",
      STUDENT: "Student",
    };
    return labels[userRole] || userRole || "User";
  }, [userRole]);
  const initials = useMemo(() => {
    return displayName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "U";
  }, [displayName]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/50 bg-white/80 backdrop-blur-md px-4 py-3.5 sm:px-6 shadow-soft">
      <div className="flex items-center justify-between gap-4">
        {/* Mobile Menu Button */}
        <button
          className="inline-flex lg:hidden items-center justify-center p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-all duration-200"
          onClick={onOpenMenu}
          title="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Brand & Title */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">CO</span>
            </div>
            <div className="truncate">
              <p className="font-semibold text-slate-900 text-sm sm:text-base">CoachingOS</p>
              <p className="text-xs text-slate-500">Management Workspace</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 lg:gap-4">
          {/* Live Date/Time */}
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-xs font-semibold text-slate-700">{dateStr}</span>
            <span className="text-xs text-slate-400">{timeStr}</span>
          </div>

          {/* User Profile Badge */}
          <div className="hidden sm:flex items-center gap-3 px-3 py-2 rounded-xl bg-gradient-to-r from-brand-50 to-accent-50 border border-brand-100/50">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
              {initials}
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-semibold text-slate-900">{displayName}</p>
              <p className="text-xs text-slate-500">{roleLabel}</p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={onLogout}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg font-medium text-sm text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all duration-200 shadow-soft hover:shadow-medium"
          >
            <span className="hidden sm:inline">Logout</span>
            <span className="sm:hidden">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
