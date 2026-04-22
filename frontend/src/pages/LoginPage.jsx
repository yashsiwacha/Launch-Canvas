import { useState } from "react";
import apiClient from "../services/apiClient";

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
      onLogin();
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-100 via-white to-blue-100 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-soft">
        <p className="text-xs uppercase tracking-wider text-brand-700">Coaching SaaS</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          {isRegister ? "Create Account" : "Dashboard Login"}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {isRegister
            ? "Sign up to start managing your institute"
            : "Sign in to manage admissions, fees, attendance, and leads"}
        </p>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
        )}

        <form
          className="mt-6 space-y-4"
          onSubmit={isRegister ? handleRegisterSubmit : handleLoginSubmit}
        >
          {isRegister && (
            <>
              <label className="block text-sm font-medium text-slate-700">
                Institute Name
                <input
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  value={instituteName}
                  onChange={(e) => setInstituteName(e.target.value)}
                  required
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Full Name
                <input
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </label>
            </>
          )}

          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input
              type="password"
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-brand-600 px-4 py-2.5 font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
          >
            {loading ? "Processing..." : isRegister ? "Create Account" : "Sign In"}
          </button>
        </form>

        <button
          onClick={() => {
            setIsRegister(!isRegister);
            setError("");
          }}
          className="mt-4 w-full text-center text-sm text-brand-600 hover:text-brand-700"
        >
          {isRegister ? "Already have an account? Sign in" : "New institute? Create account"}
        </button>

        {!isRegister && (
          <div className="mt-4 rounded-lg bg-blue-50 p-3 text-xs text-slate-700">
            <p className="font-semibold">Demo Credentials:</p>
            <p>Email: admin@demo.com</p>
            <p>Password: admin123</p>
          </div>
        )}
      </div>
    </div>
  );
}
