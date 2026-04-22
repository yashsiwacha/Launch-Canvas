import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { AppProvider } from "./context/AppContext";
import AppLayout from "./components/AppLayout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import LeadsPage from "./pages/LeadsPage";
import StudentsPage from "./pages/StudentsPage";
import FeesPage from "./pages/FeesPage";
import AttendancePage from "./pages/AttendancePage";
import NotificationsPage from "./pages/NotificationsPage";
import SettingsPage from "./pages/SettingsPage";

function RequireAuth({ loggedIn, children }) {
  const location = useLocation();
  if (!loggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user already has a token from a previous session
    const token = localStorage.getItem("demo_auth_token");
    if (token) {
      setLoggedIn(true);
    }
    setLoading(false);
  }, []);

  const handleLogin = () => {
    setLoggedIn(true);
    navigate("/dashboard");
  };

  const handleLogout = () => {
    setLoggedIn(false);
    localStorage.removeItem("demo_auth_token");
    localStorage.removeItem("institute_id");
    navigate("/login");
  };

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <AppProvider>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

        {/* Protected app routes */}
        <Route
          path="/app/*"
          element={
            <RequireAuth loggedIn={loggedIn}>
              <AppLayout onLogout={handleLogout} />
            </RequireAuth>
          }
        >
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="leads" element={<LeadsPage />} />
          <Route path="students" element={<StudentsPage />} />
          <Route path="fees" element={<FeesPage />} />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Redirect login to app on success */}
        <Route path="/dashboard" element={loggedIn ? <Navigate to="/app/dashboard" replace /> : <Navigate to="/login" replace />} />
        
        {/* Catch all */}
        <Route path="*" element={<Navigate to={loggedIn ? "/app/dashboard" : "/"} replace />} />
      </Routes>
    </AppProvider>
  );
}
