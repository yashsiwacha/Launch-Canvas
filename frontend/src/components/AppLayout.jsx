import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import DemoBanner from "./DemoBanner";

export default function AppLayout({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex-1">
        <Navbar onOpenMenu={() => setMenuOpen(true)} onLogout={onLogout} />
        <main className="space-y-6 p-4 sm:p-6">
          <DemoBanner />
          <Outlet />
        </main>
      </div>
    </div>
  );
}
