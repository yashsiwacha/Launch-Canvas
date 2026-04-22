import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";

export default function AttendancePage() {
  const { students, attendance, fetchAttendance, markAttendanceStatus } = useContext(AppContext);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [savingStudentId, setSavingStudentId] = useState(null);
  const [actionError, setActionError] = useState("");

  useEffect(() => {
    fetchAttendance(selectedDate);
  }, [fetchAttendance, selectedDate]);

  const batches = useMemo(
    () => [...new Set(students.map((student) => student.batch).filter(Boolean))],
    [students]
  );

  const filteredStudents = useMemo(() => {
    if (!selectedBatch) return students;
    return students.filter((student) => student.batch === selectedBatch);
  }, [students, selectedBatch]);

  const attendanceByStudentId = useMemo(() => {
    const map = new Map();
    attendance.forEach((record) => {
      const studentId = record.student?.id || record.studentId;
      if (studentId) map.set(studentId, record);
    });
    return map;
  }, [attendance]);

  const markStudent = async (studentId, present) => {
    try {
      setActionError("");
      setSavingStudentId(studentId);
      await markAttendanceStatus({ studentId, present, date: selectedDate });
    } catch (error) {
      setActionError(error?.response?.data?.message || "Could not save attendance. Please try again.");
    } finally {
      setSavingStudentId(null);
    }
  };

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Daily Attendance</h2>
        <p className="text-sm text-slate-600">Select a batch, then mark each student present or absent.</p>
      </div>

      <div className="grid gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Attendance Date</label>
          <input
            type="date"
            className="input-base"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Batch</label>
          <select
            className="input-base"
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
          >
            <option value="">All Batches</option>
            {batches.map((batch) => (
              <option key={batch} value={batch}>
                {batch}
              </option>
            ))}
          </select>
        </div>
      </div>

      {actionError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
          {actionError}
        </div>
      ) : null}

      <div className="space-y-3">
        {filteredStudents.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-8 text-center text-slate-600 shadow-sm">
            No students found for this batch.
          </div>
        ) : (
          filteredStudents.map((student) => {
            const record = attendanceByStudentId.get(student.id);
            const status = record ? (record.present ? "Present" : "Absent") : "Not Marked";

            return (
              <div
                key={student.id}
                className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-900">{student.fullName}</p>
                  <p className="text-sm text-slate-600">Batch: {student.batch}</p>
                  <p className="text-xs font-medium text-slate-500">Status: {status}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={savingStudentId === student.id}
                    onClick={() => markStudent(student.id, true)}
                    className={`rounded-md px-4 py-2 text-sm font-semibold text-white transition ${
                      record?.present ? "bg-emerald-700" : "bg-emerald-600 hover:bg-emerald-700"
                    } disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    Present
                  </button>
                  <button
                    type="button"
                    disabled={savingStudentId === student.id}
                    onClick={() => markStudent(student.id, false)}
                    className={`rounded-md px-4 py-2 text-sm font-semibold text-white transition ${
                      record && !record.present ? "bg-rose-700" : "bg-rose-600 hover:bg-rose-700"
                    } disabled:cursor-not-allowed disabled:opacity-60`}
                  >
                    Absent
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
