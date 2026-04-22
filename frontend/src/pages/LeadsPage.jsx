import { useContext } from "react";
import DataTable from "../components/DataTable";
import { AppContext } from "../context/AppContext";

const columns = [
  { key: "studentName", label: "Student Name" },
  { key: "courseInterest", label: "Course Interest" },
  { key: "phone", label: "Phone" },
  { key: "status", label: "Status" },
  { key: "followUpDate", label: "Follow-up Date" }
];

export default function LeadsPage() {
  const { leads, convertLead, markFollowedUp } = useContext(AppContext);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Inquiry Leads</h2>
        <p className="text-sm text-slate-600">Track and convert admissions faster.</p>
      </div>
      <DataTable
        columns={columns}
        rows={leads}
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
    </section>
  );
}
