export default function Navbar({ onOpenMenu, onLogout }) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <button
          className="rounded-md border border-slate-300 p-2 text-slate-700 lg:hidden"
          onClick={onOpenMenu}
        >
          Menu
        </button>
        <div className="text-sm text-slate-600">
          <p className="font-semibold text-slate-900">Owner Dashboard Demo</p>
          <p>Built to increase admissions and reduce admin work.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700">
            Admin: Neha Kapoor
          </div>
          <button
            onClick={onLogout}
            className="rounded-md border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
