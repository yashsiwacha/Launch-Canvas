import { useContext, useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import FormModal from "../components/FormModal";
import { AppContext } from "../context/AppContext";

const columns = [
  { key: "fullName", label: "Name" },
  { key: "email", label: "Email" },
  { key: "phoneNumber", label: "Phone" },
  { key: "batch", label: "Batch" },
  { key: "course", label: "Course" },
  { key: "enrolledAt", label: "Join Date" },
  { key: "active", label: "Status" }
];

export default function StudentsPage() {
  const { students, createStudent, isTeacher, isStudent } = useContext(AppContext);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    batch: "",
    course: ""
  });

  const rows = useMemo(
    () =>
      students.map((student) => ({
        ...student,
        enrolledAt: student.enrolledAt ? new Date(student.enrolledAt).toLocaleDateString("en-IN") : "-",
        active: student.active ? "Active" : "Inactive"
      })),
    [students]
  );

  const handleCreateStudent = async () => {
    setError("");
    setSaving(true);
    try {
      await createStudent(form);
      setOpen(false);
      setForm({
        fullName: "",
        email: "",
        phoneNumber: "",
        batch: "",
        course: ""
      });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add student.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Students</h2>
          <p className="text-sm text-slate-600">
            {isTeacher
              ? "Showing only students from your assigned batches."
              : "Current active students by batch and fee status."}
          </p>
        </div>
        {!isTeacher && !isStudent ? (
          <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
            + Add Student
          </button>
        ) : null}
      </div>
      <DataTable columns={columns} rows={rows} />

      {!isTeacher && !isStudent ? (
      <FormModal
        open={open}
        title="Add New Student"
        onClose={() => {
          setOpen(false);
          setError("");
        }}
        onSubmit={handleCreateStudent}
      >
        {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Full Name</label>
          <input
            className="input-base"
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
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
          <label className="mb-2 block text-sm font-semibold text-slate-700">Batch</label>
          <input
            className="input-base"
            value={form.batch}
            onChange={(e) => setForm((prev) => ({ ...prev, batch: e.target.value }))}
            required
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Course</label>
          <input
            className="input-base"
            value={form.course}
            onChange={(e) => setForm((prev) => ({ ...prev, course: e.target.value }))}
          />
        </div>
        {saving ? <p className="text-sm text-slate-500">Saving student...</p> : null}
      </FormModal>
      ) : null}
    </section>
  );
}
