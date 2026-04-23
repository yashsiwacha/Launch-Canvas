import { useContext, useEffect, useMemo, useState } from "react";
import FormModal from "../components/FormModal";
import apiClient from "../services/apiClient";
import { AppContext } from "../context/AppContext";

export default function SettingsPage() {
  const { instituteId, userRole } = useContext(AppContext);
  const [instituteName] = useState("Demo Coaching Institute");
  const [city] = useState("Bangalore");
  const [state] = useState("Karnataka");
  const [phone] = useState("9876543210");
  const [email] = useState("demo@coaching.com");
  const [activeTab, setActiveTab] = useState("institute");
  const [staffUsers, setStaffUsers] = useState([]);
  const [staffLoading, setStaffLoading] = useState(false);
  const [openStaffModal, setOpenStaffModal] = useState(false);
  const [staffError, setStaffError] = useState("");
  const [staffSaving, setStaffSaving] = useState(false);
  const [staffForm, setStaffForm] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "STAFF",
    monthlySalary: ""
  });

  const isAdminUser = userRole === "ADMIN";

  const fetchStaffUsers = async () => {
    setStaffLoading(true);
    try {
      const response = await apiClient.get("/users/staff-members");
      setStaffUsers(response.data || []);
    } catch (error) {
      setStaffError(error.response?.data?.message || "Failed to load staff users.");
    } finally {
      setStaffLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === "staff" && isAdminUser) {
      fetchStaffUsers();
    }
  }, [activeTab, isAdminUser]);

  const roleBadgeClass = useMemo(() => ({
    ADMIN: "bg-blue-100 text-blue-800",
    STAFF: "bg-violet-100 text-violet-800",
    ACCOUNTANT: "bg-emerald-100 text-emerald-800",
    TEACHER: "bg-amber-100 text-amber-800"
  }), []);

  const handleCreateStaff = async () => {
    setStaffSaving(true);
    setStaffError("");
    try {
      const response = await apiClient.post("/users/staff-members", staffForm);
      setStaffUsers((prev) => [...prev, response.data]);
      setOpenStaffModal(false);
      setStaffForm({ fullName: "", email: "", password: "", role: "STAFF", monthlySalary: "" });
    } catch (error) {
      setStaffError(error.response?.data?.message || "Failed to create staff user.");
    } finally {
      setStaffSaving(false);
    }
  };

  const handleRemoveUser = async (userId) => {
    try {
      await apiClient.delete(`/users/${userId}`);
      setStaffUsers((prev) => prev.filter((user) => user.id !== userId));
    } catch (error) {
      setStaffError(error.response?.data?.message || "Failed to remove user.");
    }
  };

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="mt-2 text-slate-600">Manage your institute profile and preferences</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-slate-200">
        <div className="flex space-x-8">
          {[
            { id: "institute", label: "Institute Profile" },
            { id: "staff", label: "Staff Users" },
            { id: "billing", label: "Billing & Plans" },
            { id: "integrations", label: "Integrations" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 px-1 border-b-2 font-medium text-sm transition ${
                activeTab === tab.id
                  ? "border-brand-600 text-brand-600"
                  : "border-transparent text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Institute Profile Tab */}
      {activeTab === "institute" && (
        <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-900 mb-2">
              Institute Name
            </label>
            <input
              type="text"
              defaultValue={instituteName}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                City
              </label>
              <input
                type="text"
                defaultValue={city}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                State
              </label>
              <input
                type="text"
                defaultValue={state}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                defaultValue={phone}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                Email
              </label>
              <input
                type="email"
                defaultValue={email}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
            </div>
          </div>

          <button className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">
            Save Changes
          </button>
        </div>
      )}

      {/* Staff Users Tab */}
      {activeTab === "staff" && (
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <div className="space-y-4">
            {isAdminUser ? (
              <button
                className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700"
                onClick={() => {
                  setStaffError("");
                  setOpenStaffModal(true);
                }}
              >
                + Add Staff Member
              </button>
            ) : (
              <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
                Only admin users can add or remove staff members.
              </div>
            )}

            {staffError ? (
              <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {staffError}
              </div>
            ) : null}

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Role</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Monthly Salary</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-slate-900">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {staffLoading ? (
                    <tr>
                      <td className="px-6 py-4 text-sm text-slate-500" colSpan="5">Loading users...</td>
                    </tr>
                  ) : staffUsers.length === 0 ? (
                    <tr>
                      <td className="px-6 py-4 text-sm text-slate-500" colSpan="5">No staff users found.</td>
                    </tr>
                  ) : (
                    staffUsers.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-slate-50">
                        <td className="px-6 py-3 text-sm text-slate-900">{user.fullName}</td>
                        <td className="px-6 py-3 text-sm text-slate-600">{user.email}</td>
                        <td className="px-6 py-3">
                          <span className={`px-2 py-1 text-xs rounded ${roleBadgeClass[user.role] || "bg-slate-100 text-slate-800"}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-3 text-sm text-slate-700">₹{Number(user.monthlySalary || 0).toLocaleString("en-IN")}</td>
                        <td className="px-6 py-3 text-right">
                          {isAdminUser && user.role !== "ADMIN" ? (
                            <button
                              className="text-red-600 hover:text-red-700 text-sm"
                              onClick={() => handleRemoveUser(user.id)}
                            >
                              Remove
                            </button>
                          ) : (
                            <span className="text-xs text-slate-400">Protected</span>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <FormModal
            open={openStaffModal}
            title="Add Staff Member"
            onClose={() => {
              setOpenStaffModal(false);
              setStaffError("");
            }}
            onSubmit={handleCreateStaff}
          >
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Full Name</label>
              <input
                className="input-base"
                value={staffForm.fullName}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, fullName: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
              <input
                type="email"
                className="input-base"
                value={staffForm.email}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Password</label>
              <input
                type="password"
                className="input-base"
                value={staffForm.password}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, password: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Role</label>
              <select
                className="input-base"
                value={staffForm.role}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, role: e.target.value }))}
              >
                <option value="STAFF">Staff</option>
                <option value="ACCOUNTANT">Accountant</option>
                <option value="TEACHER">Teacher</option>
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">Monthly Salary</label>
              <input
                type="number"
                min="0"
                className="input-base"
                value={staffForm.monthlySalary}
                onChange={(e) => setStaffForm((prev) => ({ ...prev, monthlySalary: e.target.value }))}
                placeholder="35000"
              />
            </div>
            {staffSaving ? <p className="text-sm text-slate-500">Creating user...</p> : null}
          </FormModal>
        </div>
      )}

      {/* Billing Tab */}
      {activeTab === "billing" && (
        <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-4">
          <div className="border border-slate-200 rounded-lg p-4 bg-blue-50">
            <p className="text-sm text-slate-700">
              <span className="font-semibold">Current Plan:</span> Professional (₹5,999/month)
            </p>
            <p className="text-sm text-slate-700 mt-1">
              <span className="font-semibold">Next Billing:</span> May 22, 2026
            </p>
          </div>
          <button className="border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-50">
            Upgrade Plan
          </button>
        </div>
      )}

      {/* Integrations Tab */}
      {activeTab === "integrations" && (
        <div className="bg-white rounded-lg border border-slate-200 p-6 space-y-4">
          <div className="border border-slate-200 rounded-lg p-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">SMS Notifications</h3>
              <p className="text-sm text-slate-600">Send fee reminders via SMS</p>
            </div>
            <button className="bg-slate-200 px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-300">
              Configure
            </button>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">Payment Gateway</h3>
              <p className="text-sm text-slate-600">Accept online payments (Coming Soon)</p>
            </div>
            <button disabled className="bg-slate-100 px-4 py-2 rounded-lg text-slate-400 cursor-not-allowed">
              Coming Soon
            </button>
          </div>

          <div className="border border-slate-200 rounded-lg p-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">Email Integration</h3>
              <p className="text-sm text-slate-600">Custom email domain for notifications</p>
            </div>
            <button className="bg-slate-200 px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-300">
              Configure
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
