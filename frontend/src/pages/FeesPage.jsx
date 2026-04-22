import { useContext, useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import { AppContext } from "../context/AppContext";

const columns = [
  { key: "studentName", label: "Student" },
  { key: "totalFees", label: "Total Fees" },
  { key: "paidAmount", label: "Paid" },
  { key: "dueAmount", label: "Due" },
  { key: "installment", label: "Installments" },
  { key: "status", label: "Status" }
];

export default function FeesPage() {
  const { fees } = useContext(AppContext);
  const [receipt, setReceipt] = useState(null);

  const rows = useMemo(
    () =>
      fees.map((row) => ({
        ...row,
        totalFees: `Rs ${row.totalFees.toLocaleString("en-IN")}`,
        paidAmount: `Rs ${row.paidAmount.toLocaleString("en-IN")}`,
        dueAmount: `Rs ${row.dueAmount.toLocaleString("en-IN")}`
      })),
    [fees]
  );

  const dueCount = fees.filter((fee) => fee.status === "Due").length;
  const paidCount = fees.filter((fee) => fee.status === "Paid").length;

  return (
    <section className="space-y-4">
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
            <h3 className="text-lg font-bold text-slate-900">Receipt {receipt.receiptNo}</h3>
            <button className="text-sm text-slate-600" onClick={() => setReceipt(null)}>
              Close
            </button>
          </div>
          <p className="mt-2 text-sm text-slate-700">Student: {receipt.studentName}</p>
          <p className="text-sm text-slate-700">Total: {receipt.totalFees}</p>
          <p className="text-sm text-slate-700">Paid: {receipt.paidAmount}</p>
          <p className="text-sm text-slate-700">Due: {receipt.dueAmount}</p>
        </div>
      ) : null}
    </section>
  );
}
