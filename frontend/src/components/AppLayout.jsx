import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import DemoBanner from "./DemoBanner";

export default function AppLayout({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Sidebar */}
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <Navbar onOpenMenu={() => setMenuOpen(true)} onLogout={onLogout} />

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="min-h-full p-4 sm:p-6 lg:p-8">
            {/* Demo Banner */}
            <div className="mb-6">
              <DemoBanner />
            </div>

            {/* Page Content with Animation */}
            <div className="animate-fade-in">
              <Outlet />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200/50 bg-white/50 backdrop-blur px-6 py-4 text-center text-xs text-slate-500">
          <p>© 2026 Launch Canvas • Institute Management Platform • All rights reserved</p>
        </footer>
      </div>
    </div>
  );
}
