import { useContext, useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import { AppContext } from "../context/AppContext";

const columns = [
  { key: "fullName", label: "Student Name" },
  { key: "interestedCourse", label: "Course Interest" },
  { key: "phoneNumber", label: "Phone" },
  { key: "status", label: "Status" },
  { key: "lastFollowUp", label: "Follow-up Date" }
];

export default function LeadsPage() {
  const { leads, createLead, convertLead, markFollowedUp } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    interestedCourse: "",
    source: "Website"
  });

  const rows = useMemo(
    () =>
      leads.map((lead) => ({
        ...lead,
        status: lead.status ? lead.status.replace("_", " ") : "NEW",
        lastFollowUp: lead.lastFollowUp
          ? new Date(lead.lastFollowUp).toLocaleDateString("en-IN")
          : "Pending"
      })),
    [leads]
  );

  const handleCreateLead = async () => {
    setError("");
    setSaving(true);
    try {
      await createLead(form);
      setOpen(false);
      setForm({
        fullName: "",
        phoneNumber: "",
        email: "",
        interestedCourse: "",
        source: "Website"
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add lead.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Inquiry Leads</h2>
          <p className="text-sm text-slate-600">Track and convert admissions faster.</p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
          + Add Lead
        </button>
      </div>
      <DataTable
        columns={columns}
        rows={rows}
        actions={(row) => (
          <>
            <button
              className="rounded-md bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
              onClick={() => convertLead(row.id)}
            >
              Convert to Admission
            </button>
            <button
              className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
              onClick={() => markFollowedUp(row.id)}
            >
              Mark Followed Up
            </button>
          </>
        )}
      />

      <FormModal
        open={open}
        title="Add New Lead"
        onClose={() => {
          setOpen(false);
          setError("");
        }}
        onSubmit={handleCreateLead}
      >
        {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Student Name</label>
          <input
            className="input-base"
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Phone</label>
          <input
            className="input-base"
            value={form.phoneNumber}
            onChange={(e) => setForm((prev) => ({ ...prev, phoneNumber: e.target.value }))}
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
          <input
            type="email"
            className="input-base"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Interested Course</label>
          <input
            className="input-base"
            value={form.interestedCourse}
            onChange={(e) => setForm((prev) => ({ ...prev, interestedCourse: e.target.value }))}
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Source</label>
          <select
            className="input-base"
            value={form.source}
            onChange={(e) => setForm((prev) => ({ ...prev, source: e.target.value }))}
          >
            <option value="Website">Website</option>
            <option value="Referral">Referral</option>
            <option value="Walk-in">Walk-in</option>
            <option value="Social Media">Social Media</option>
          </select>
        </div>
        {saving ? <p className="text-sm text-slate-500">Saving lead...</p> : null}
      </FormModal>
    </section>
  );
}
