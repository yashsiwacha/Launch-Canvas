import { useContext } from "react";
import DataTable from "../components/DataTable";
import { AppContext } from "../context/AppContext";

const columns = [
  { key: "name", label: "Name" },
  { key: "batch", label: "Batch" },
  { key: "course", label: "Course" },
  { key: "joinDate", label: "Join Date" },
  { key: "feesStatus", label: "Fees Status" }
];

export default function StudentsPage() {
  const { students } = useContext(AppContext);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Students</h2>
        <p className="text-sm text-slate-600">Current active students by batch and fee status.</p>
      </div>
      <DataTable columns={columns} rows={students} />
    </section>
  );
}
