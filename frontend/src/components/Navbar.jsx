export default function Navbar({ onOpenMenu, onLogout }) {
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
              <span className="text-white font-bold text-sm">LC</span>
            </div>
            <div className="truncate">
              <p className="font-semibold text-slate-900 text-sm sm:text-base">Launch Canvas</p>
              <p className="text-xs text-slate-500">Institute Management Dashboard</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3 lg:gap-4">
          {/* User Profile Badge */}
          <div className="hidden sm:flex items-center gap-3 px-3 py-2 rounded-xl bg-gradient-to-r from-brand-50 to-accent-50 border border-brand-100/50">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white text-xs font-bold">
              NK
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-semibold text-slate-900">Neha Kapoor</p>
              <p className="text-xs text-slate-500">Admin</p>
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
