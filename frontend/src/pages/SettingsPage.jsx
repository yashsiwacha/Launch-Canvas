import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function SettingsPage() {
  const { instituteId } = useContext(AppContext);
  const [instituteName] = useState("Demo Coaching Institute");
  const [city] = useState("Bangalore");
  const [state] = useState("Karnataka");
  const [phone] = useState("9876543210");
  const [email] = useState("demo@coaching.com");
  const [activeTab, setActiveTab] = useState("institute");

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
            <button className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">
              + Add Staff Member
            </button>

            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-slate-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Name</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Email</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Role</th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-slate-900">Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-slate-50">
                    <td className="px-6 py-3 text-sm text-slate-900">Admin User</td>
                    <td className="px-6 py-3 text-sm text-slate-600">admin@demo.com</td>
                    <td className="px-6 py-3"><span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">Admin</span></td>
                    <td className="px-6 py-3 text-right"><button className="text-red-600 hover:text-red-700 text-sm">Remove</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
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
