import { useEffect, useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import apiClient from "../services/apiClient";

const columns = [
  { key: "employeeName", label: "Employee" },
  { key: "role", label: "Role" },
  { key: "monthYear", label: "Salary Month" },
  { key: "amount", label: "Gross Salary" },
  { key: "paidAmount", label: "Paid" },
  { key: "dueAmount", label: "Due" },
  { key: "status", label: "Status" }
];

export default function SalariesPage() {
  const [salaryRows, setSalaryRows] = useState([]);
  const [staffUsers, setStaffUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openCreate, setOpenCreate] = useState(false);
  const [openPayment, setOpenPayment] = useState(false);
  const [selectedSalary, setSelectedSalary] = useState(null);
  const [saving, setSaving] = useState(false);
  const [paymentSaving, setPaymentSaving] = useState(false);
  const [form, setForm] = useState({
    userId: "",
    amount: "",
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    remarks: ""
  });
  const [paymentAmount, setPaymentAmount] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const [salaryResponse, usersResponse] = await Promise.all([
        apiClient.get("/salaries"),
        apiClient.get("/users/staff-members")
      ]);
      setSalaryRows(salaryResponse.data || []);
      setStaffUsers((usersResponse.data || []).filter((user) => user.role !== "ADMIN"));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load salary data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const rows = useMemo(
    () => salaryRows.map((row) => ({
      ...row,
      amountRaw: Number(row.amount || 0),
      paidAmountRaw: Number(row.paidAmount || 0),
      employeeName: row.user?.fullName || "-",
      role: row.user?.role || "-",
      monthYear: `${String(row.month).padStart(2, "0")}/${row.year}`,
      amount: `Rs ${Number(row.amount || 0).toLocaleString("en-IN")}`,
      paidAmount: `Rs ${Number(row.paidAmount || 0).toLocaleString("en-IN")}`,
      dueAmount: `Rs ${Math.max(Number(row.amount || 0) - Number(row.paidAmount || 0), 0).toLocaleString("en-IN")}`,
      status: row.status || "PENDING"
    })),
    [salaryRows]
  );

  const pendingCount = salaryRows.filter((salary) => salary.status !== "PAID").length;
  const paidCount = salaryRows.filter((salary) => salary.status === "PAID").length;
  const monthlyOutflow = salaryRows
    .filter((salary) => salary.month === new Date().getMonth() + 1 && salary.year === new Date().getFullYear())
    .reduce((sum, salary) => sum + Number(salary.amount || 0), 0);

  const handleCreateSalary = async () => {
    setSaving(true);
    setError("");
    try {
      const response = await apiClient.post("/salaries", {
        user: { id: Number(form.userId) },
        amount: Number(form.amount),
        month: Number(form.month),
        year: Number(form.year),
        remarks: form.remarks || null
      });
      setSalaryRows((prev) => [response.data, ...prev]);
      setOpenCreate(false);
      setForm({ userId: "", amount: "", month: new Date().getMonth() + 1, year: new Date().getFullYear(), remarks: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create salary record.");
    } finally {
      setSaving(false);
    }
  };

  const handleRecordPayment = async () => {
    if (!selectedSalary) return;
    setPaymentSaving(true);
    setError("");
    try {
      const response = await apiClient.post(`/salaries/${selectedSalary.id}/payment?amount=${paymentAmount}`);
      setSalaryRows((prev) => prev.map((salary) => salary.id === response.data.id ? response.data : salary));
      setOpenPayment(false);
      setSelectedSalary(null);
      setPaymentAmount("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to record salary payment.");
    } finally {
      setPaymentSaving(false);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Salaries</h2>
          <p className="text-sm text-slate-600">Manage teacher and staff salary cycles, dues, and payouts.</p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOpenCreate(true)}>
          + Create Salary Record
        </button>
      </div>

      {error ? (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <p className="text-sm text-slate-600">Pending Salary Records</p>
          <p className="text-2xl font-bold text-amber-700">{pendingCount}</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="text-sm text-slate-600">Paid Salary Records</p>
          <p className="text-2xl font-bold text-emerald-700">{paidCount}</p>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
          <p className="text-sm text-slate-600">Current Month Outflow</p>
          <p className="text-2xl font-bold text-blue-700">₹{monthlyOutflow.toLocaleString("en-IN")}</p>
        </div>
      </div>

      {loading ? <p className="text-sm text-slate-500">Loading salary records...</p> : null}

      <DataTable
        columns={columns}
        rows={rows}
        actions={(row) => (
          row.status !== "PAID" ? (
            <button
              className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700"
              onClick={() => {
                setSelectedSalary(row);
                const due = Math.max(Number(row.amountRaw || 0) - Number(row.paidAmountRaw || 0), 0);
                setPaymentAmount(String(due || ""));
                setOpenPayment(true);
              }}
            >
              Record Payment
            </button>
          ) : null
        )}
      />

      <FormModal
        open={openCreate}
        title="Create Salary Record"
        onClose={() => setOpenCreate(false)}
        onSubmit={handleCreateSalary}
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Employee</label>
          <select
            className="input-base"
            value={form.userId}
            onChange={(e) => {
              const chosen = staffUsers.find((user) => user.id === Number(e.target.value));
              setForm((prev) => ({
                ...prev,
                userId: e.target.value,
                amount: chosen?.monthlySalary ?? prev.amount
              }));
            }}
            required
          >
            <option value="">Select employee</option>
            {staffUsers.map((user) => (
              <option key={user.id} value={user.id}>
                {user.fullName} ({user.role})
              </option>
            ))}
          </select>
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
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Remarks</label>
          <input
            className="input-base"
            value={form.remarks}
            onChange={(e) => setForm((prev) => ({ ...prev, remarks: e.target.value }))}
          />
        </div>
        {saving ? <p className="text-sm text-slate-500">Creating salary record...</p> : null}
      </FormModal>

      <FormModal
        open={openPayment}
        title="Record Salary Payment"
        onClose={() => {
          setOpenPayment(false);
          setSelectedSalary(null);
          setPaymentAmount("");
        }}
        onSubmit={handleRecordPayment}
      >
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Payment Amount</label>
          <input
            type="number"
            min="1"
            className="input-base"
            value={paymentAmount}
            onChange={(e) => setPaymentAmount(e.target.value)}
            required
          />
        </div>
        {paymentSaving ? <p className="text-sm text-slate-500">Recording payment...</p> : null}
      </FormModal>
    </section>
  );
}