import { useContext, useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import { AppContext } from "../context/AppContext";

const columns = [
  { key: "studentName", label: "Student" },
  { key: "monthYear", label: "Billing Month" },
  { key: "amount", label: "Total Fees" },
  { key: "paidAmount", label: "Paid" },
  { key: "dueAmount", label: "Due" },
  { key: "status", label: "Status" }
];

export default function FeesPage() {
  const { fees, students, createFee, isTeacher, isStudent } = useContext(AppContext);
  const [receipt, setReceipt] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    studentId: "",
    amount: "",
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear()
  });

  const rows = useMemo(
    () =>
      fees.map((row) => ({
        ...row,
        studentName: row.student?.fullName || "-",
        monthYear: `${row.month}/${row.year}`,
        amount: `Rs ${Number(row.amount || 0).toLocaleString("en-IN")}`,
        paidAmount: `Rs ${Number(row.paidAmount || 0).toLocaleString("en-IN")}`,
        dueAmount: `Rs ${Math.max(Number(row.amount || 0) - Number(row.paidAmount || 0), 0).toLocaleString("en-IN")}`
      })),
    [fees]
  );

  const dueCount = fees.filter((fee) => fee.status !== "PAID").length;
  const paidCount = fees.filter((fee) => fee.status === "PAID").length;

  const handleCreateFee = async () => {
    setError("");
    setSaving(true);
    try {
      await createFee(form);
      setOpen(false);
      setForm({
        studentId: "",
        amount: "",
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear()
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create fee.");
    } finally {
      setSaving(false);
    }
  };

  if (isTeacher || isStudent) {
    return (
      <section className="space-y-4">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="text-xl font-bold text-amber-900">Fee Access Restricted</h2>
          <p className="mt-2 text-sm text-amber-800">
            Teachers and students do not have access to the fee system.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Fees</h2>
          <p className="text-sm text-slate-600">Manage fee records and payment tracking.</p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
          + Create Fee
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4">
          <p className="text-sm text-slate-600">Due Students</p>
          <p className="text-2xl font-bold text-rose-700">{dueCount}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm text-slate-600">Paid Students</p>
          <p className="text-2xl font-bold text-emerald-700">{paidCount}</p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm text-slate-600">Installments Tracked</p>
          <p className="text-2xl font-bold text-blue-700">{fees.length}</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        rows={rows}
        actions={(row) => (
          <button
            className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
            onClick={() => setReceipt(row)}
          >
            View Receipt
          </button>
        )}
      />

      {receipt ? (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">Fee Details</h3>
            <button className="text-sm text-slate-600" onClick={() => setReceipt(null)}>
              Close
            </button>
          </div>
          <p className="mt-2 text-sm text-slate-700">Student: {receipt.studentName}</p>
          <p className="text-sm text-slate-700">Period: {receipt.monthYear}</p>
          <p className="text-sm text-slate-700">Total: {receipt.amount}</p>
          <p className="text-sm text-slate-700">Paid: {receipt.paidAmount}</p>
          <p className="text-sm text-slate-700">Due: {receipt.dueAmount}</p>
        </div>
      ) : null}

      <FormModal
        open={open}
        title="Create Fee Record"
        onClose={() => {
          setOpen(false);
          setError("");
        }}
        onSubmit={handleCreateFee}
      >
        {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Student</label>
          {students.length > 0 ? (
            <select
              className="input-base"
              value={form.studentId}
              onChange={(e) => setForm((prev) => ({ ...prev, studentId: e.target.value }))}
              required
            >
              <option value="">Select student</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.fullName} ({student.batch})
                </option>
              ))}
            </select>
          ) : (
            <input
              type="number"
              min="1"
              className="input-base"
              placeholder="Enter student ID"
              value={form.studentId}
              onChange={(e) => setForm((prev) => ({ ...prev, studentId: e.target.value }))}
              required
            />
          )}
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Amount</label>
          <input
            type="number"
            min="1"
            className="input-base"
            value={form.amount}
            onChange={(e) => setForm((prev) => ({ ...prev, amount: e.target.value }))}
            required
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Month</label>
            <input
              type="number"
              min="1"
              max="12"
              className="input-base"
              value={form.month}
              onChange={(e) => setForm((prev) => ({ ...prev, month: e.target.value }))}
              required
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Year</label>
            <input
              type="number"
              min="2024"
              className="input-base"
              value={form.year}
              onChange={(e) => setForm((prev) => ({ ...prev, year: e.target.value }))}
              required
            />
          </div>
        </div>
        {saving ? <p className="text-sm text-slate-500">Saving fee record...</p> : null}
      </FormModal>
    </section>
  );
}
