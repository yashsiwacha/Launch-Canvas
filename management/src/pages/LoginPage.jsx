import { useState } from "react";
import apiClient from "../services/apiClient";

const DEMO_USERS = [
  { label: "Admin", email: "admin@demo.com", password: "admin123" },
  { label: "Staff", email: "staff@demo.com", password: "staff123" },
  { label: "Accounts", email: "accounts@demo.com", password: "accounts123" },
  { label: "Teacher - Physics", email: "teacher.physics@demo.com", password: "teacher123" },
  { label: "Teacher - Maths", email: "teacher.maths@demo.com", password: "teacher123" },
  { label: "Student - Rajesh", email: "student.rajesh@demo.com", password: "student123" },
  { label: "Student - Priya", email: "student.priya@demo.com", password: "student123" },
  { label: "Student - Arjun", email: "student.arjun@demo.com", password: "student123" },
];

export default function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isRegister, setIsRegister] = useState(false);
  const [instituteName, setInstituteName] = useState("");
  const [fullName, setFullName] = useState("");

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiClient.post("/auth/login", { email, password });
      localStorage.setItem("demo_auth_token", response.data.token);
      localStorage.setItem("institute_id", response.data.instituteId);
      localStorage.setItem("user_role", response.data.role || "ADMIN");
      localStorage.setItem("user_id", response.data.userId);
      localStorage.setItem("user_name", response.data.fullName || "");
      localStorage.setItem("user_batch", response.data.batch || "");
      onLogin();
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiClient.post("/auth/register", {
        email,
        password,
        fullName,
        instituteName
      });
      localStorage.setItem("demo_auth_token", response.data.token);
      localStorage.setItem("institute_id", response.data.instituteId);
      localStorage.setItem("user_role", response.data.role || "ADMIN");
      localStorage.setItem("user_id", response.data.userId);
      localStorage.setItem("user_name", response.data.fullName || "");
      localStorage.setItem("user_batch", response.data.batch || "");
      onLogin();
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50/50 p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-brand-200/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent-200/20 blur-3xl" />
      </div>

      {/* Content Container */}
      <div className="w-full max-w-md relative z-10">
        {/* Card */}
        <div className="card-elevated rounded-2xl p-8 sm:p-10">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3 mb-8">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">CO</span>
            </div>
            <div>
              <p className="font-bold text-slate-900">CoachingOS</p>
              <p className="text-xs text-slate-500">Management Login</p>
            </div>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900">
              {isRegister ? "Create CoachingOS Workspace" : "Welcome Back"}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {isRegister
                ? "Create your account to start managing your institute with precision"
                : "Sign in to access your institute dashboard"}
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-rose-50 border border-rose-200/50 animate-shake">
              <p className="text-sm text-rose-700 font-medium">
                <span className="mr-2">⚠️</span>{error}
              </p>
            </div>
          )}

          {/* Form */}
          <form
            className="space-y-5"
            onSubmit={isRegister ? handleRegisterSubmit : handleLoginSubmit}
          >
            {isRegister && (
              <>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Institute Name
                  </label>
                  <input
                    type="text"
                    className="input-base"
                    placeholder="Bright Future Academy"
                    value={instituteName}
                    onChange={(e) => setInstituteName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="input-base"
                    placeholder="John Doe"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                className="input-base"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>
              <input
                type="password"
                className="input-base"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="inline-block animate-spin">⏳</span>
                  {isRegister ? "Creating Account..." : "Signing In..."}
                </span>
              ) : (
                <>
                  {isRegister ? "Create Account" : "Sign In"}
                  <span className="ml-2">→</span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-2 text-slate-500">or</span>
            </div>
          </div>

          {/* Toggle Auth Mode */}
          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
            }}
            className="w-full btn-secondary justify-center"
          >
            {isRegister
              ? "Already have an account? Sign in"
              : "New institute? Create account"}
          </button>

          {/* Demo Credentials */}
          {!isRegister && (
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-brand-50/80 to-accent-50/50 border border-brand-200/50">
              <p className="font-semibold text-sm text-brand-900 mb-3">🎯 Try Demo Credentials:</p>
              <div className="space-y-2 text-sm">
                {DEMO_USERS.map((demoUser) => (
                  <button
                    key={demoUser.email}
                    type="button"
                    onClick={() => {
                      setEmail(demoUser.email);
                      setPassword(demoUser.password);
                      setError("");
                    }}
                    className="w-full rounded-lg border border-brand-200 bg-white/80 px-3 py-2 text-left transition hover:border-brand-400 hover:bg-white"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-brand-800 font-medium">{demoUser.label}</span>
                      <span className="text-xs text-slate-500">Click to fill</span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-3 text-xs">
                      <span className="font-mono text-slate-700 truncate">{demoUser.email}</span>
                      <span className="font-mono text-slate-500 shrink-0">{demoUser.password}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <p className="mt-6 text-center text-xs text-slate-500">
            By signing in, you agree to our{" "}
            <a href="#" className="text-brand-600 hover:text-brand-700 font-medium">
              Terms of Service
            </a>
            {" "}and{" "}
            <a href="#" className="text-brand-600 hover:text-brand-700 font-medium">
              Privacy Policy
            </a>
          </p>
        </div>

        {/* Bottom Text */}
        <p className="mt-8 text-center text-sm text-slate-600">
          This is the <span className="font-semibold text-slate-900">CoachingOS management app</span>
        </p>
      </div>
    </div>
  );
}