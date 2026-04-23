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
import SalariesPage from "./pages/SalariesPage";
import AttendancePage from "./pages/AttendancePage";
import NotificationsPage from "./pages/NotificationsPage";
import SettingsPage from "./pages/SettingsPage";
import AssignmentsPage from "./pages/AssignmentsPage";
import TimetablePage from "./pages/TimetablePage";
import BatchTeacherPage from "./pages/BatchTeacherPage";

function RequireAuth({ loggedIn, children }) {
  const location = useLocation();
  if (!loggedIn) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}

function RequireRole({ allowedRoles, children }) {
  const role = localStorage.getItem("user_role") || "ADMIN";
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/manage/dashboard" replace />;
  }
  return children;
}

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("demo_auth_token");
    if (token) setLoggedIn(true);
    setLoading(false);
  }, []);

  const handleLogin = () => {
    setLoggedIn(true);
    navigate("/manage/dashboard");
  };

  const handleLogout = () => {
    setLoggedIn(false);
    ["demo_auth_token","institute_id","user_role","user_id","user_name","user_batch"]
      .forEach(k => localStorage.removeItem(k));
    navigate("/manage/login");
  };

  if (loading) {
    return <div className="flex h-screen items-center justify-center">Loading...</div>;
  }

  return (
    <Routes>
      {/* Marketing Website */}
      <Route path="/" element={<LandingPage />} />

      {/* Management System */}
      <Route
        path="/manage/login"
        element={loggedIn ? <Navigate to="/manage/dashboard" replace /> : <LoginPage onLogin={handleLogin} />}
      />
      <Route
        path="/manage/*"
        element={
          <RequireAuth loggedIn={loggedIn}>
            <AppProvider>
              <AppLayout onLogout={handleLogout} />
            </AppProvider>
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/manage/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="leads" element={<RequireRole allowedRoles={["ADMIN", "STAFF"]}><LeadsPage /></RequireRole>} />
        <Route path="students" element={<RequireRole allowedRoles={["ADMIN", "STAFF", "TEACHER"]}><StudentsPage /></RequireRole>} />
        <Route path="fees" element={<RequireRole allowedRoles={["ADMIN", "STAFF", "ACCOUNTANT"]}><FeesPage /></RequireRole>} />
        <Route path="salaries" element={<RequireRole allowedRoles={["ADMIN", "STAFF", "ACCOUNTANT"]}><SalariesPage /></RequireRole>} />
        <Route path="attendance" element={<AttendancePage />} />
        <Route path="assignments" element={<AssignmentsPage />} />
        <Route path="timetable" element={<TimetablePage />} />
        <Route path="batch-teachers" element={<RequireRole allowedRoles={["ADMIN", "STAFF"]}><BatchTeacherPage /></RequireRole>} />
        <Route path="notifications" element={<NotificationsPage />} />
        <Route path="settings" element={<RequireRole allowedRoles={["ADMIN", "STAFF"]}><SettingsPage /></RequireRole>} />
      </Route>

      {/* Legacy redirects */}
      <Route path="/login" element={<Navigate to="/manage/login" replace />} />
      <Route path="/app/*" element={<Navigate to="/manage/dashboard" replace />} />
      <Route path="/dashboard" element={<Navigate to="/manage/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

