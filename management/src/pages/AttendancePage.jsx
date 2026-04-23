import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";

function getInitials(name = "") {
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const AVATAR_COLORS = [
  "from-sky-400 to-blue-600",
  "from-violet-400 to-purple-600",
  "from-emerald-400 to-teal-600",
  "from-amber-400 to-orange-500",
  "from-rose-400 to-pink-600",
  "from-indigo-400 to-indigo-600",
];

function avatarColor(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) & 0xffffff;
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

export default function AttendancePage() {
  const { students, attendance, fetchAttendance, markAttendanceStatus, userRole, isStudent, isTeacher, isAdmin } = useContext(AppContext);
  const [selectedBatch, setSelectedBatch] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);
  const [savingStudentId, setSavingStudentId] = useState(null);
  const [bulkSaving, setBulkSaving] = useState(false);
  const [actionError, setActionError] = useState("");
  const [search, setSearch] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    fetchAttendance(selectedDate);
  }, [fetchAttendance, selectedDate]);

  const batches = useMemo(
    () => [...new Set(students.map((s) => s.batch).filter(Boolean))],
    [students]
  );

  const filteredStudents = useMemo(() => {
    let list = selectedBatch ? students.filter((s) => s.batch === selectedBatch) : students;
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((s) => (s.fullName || s.name || "").toLowerCase().includes(q));
    }
    return list;
  }, [students, selectedBatch, search]);

  const attendanceByStudentId = useMemo(() => {
    const map = new Map();
    attendance.forEach((record) => {
      const studentId = record.student?.id || record.studentId;
      if (studentId) map.set(studentId, record);
    });
    return map;
  }, [attendance]);

  // Stats
  const stats = useMemo(() => {
    const total = filteredStudents.length;
    let present = 0, absent = 0, notMarked = 0;
    filteredStudents.forEach((s) => {
      const rec = attendanceByStudentId.get(s.id);
      if (!rec) notMarked++;
      else if (rec.present) present++;
      else absent++;
    });
    const pct = total > 0 ? Math.round((present / total) * 100) : 0;
    return { total, present, absent, notMarked, pct };
  }, [filteredStudents, attendanceByStudentId]);

  const flash = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 2500);
  };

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

  const markAll = async (present) => {
    try {
      setActionError("");
      setBulkSaving(true);
      for (const student of filteredStudents) {
        await markAttendanceStatus({ studentId: student.id, present, date: selectedDate });
      }
      flash(present ? "All students marked Present!" : "All students marked Absent!");
    } catch (error) {
      setActionError("Bulk mark failed. Please try again.");
    } finally {
      setBulkSaving(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];
  const isToday = selectedDate === today;

  // ── Student: read-only personal view ─────────────────────────────────────
  if (isStudent) {
    const myRecord = attendance[0]; // student only gets their own from API
    const myHistory = attendance;
    return (
      <section className="space-y-6 fade-in-up">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">My Attendance</h2>
          <p className="text-sm text-slate-500 mt-0.5">Your attendance history for the last 30 days</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft text-center">
            <p className="text-2xl font-bold text-slate-900">{myHistory.length}</p>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">Records</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 shadow-soft text-center">
            <p className="text-2xl font-bold text-emerald-700">{myHistory.filter(r => r.present).length}</p>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mt-0.5">Present</p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 shadow-soft text-center">
            <p className="text-2xl font-bold text-rose-700">{myHistory.filter(r => !r.present).length}</p>
            <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider mt-0.5">Absent</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-4 shadow-soft text-center">
            <p className="text-2xl font-bold text-amber-700">
              {myHistory.length > 0 ? Math.round((myHistory.filter(r=>r.present).length/myHistory.length)*100) : 0}%
            </p>
            <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider mt-0.5">Rate</p>
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 className="font-semibold text-slate-800">Attendance Records</h3>
          </div>
          <div className="divide-y divide-slate-100">
            {myHistory.length === 0 ? (
              <p className="text-center py-10 text-slate-500">No attendance records yet</p>
            ) : myHistory.sort((a,b) => b.date?.localeCompare(a.date)).map((rec) => (
              <div key={rec.id} className="flex items-center justify-between px-5 py-3">
                <span className="text-sm text-slate-700 font-medium">
                  {new Date(rec.date + "T00:00:00").toLocaleDateString("en-IN", { weekday:"short", day:"numeric", month:"short" })}
                </span>
                <span className={`rounded-full px-3 py-1 text-xs font-bold border ${
                  rec.present ? "bg-emerald-100 text-emerald-700 border-emerald-200" : "bg-rose-100 text-rose-700 border-rose-200"
                }`}>{rec.present ? "✓ Present" : "✕ Absent"}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6 fade-in-up">
      {/* Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Daily Attendance</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {isTeacher ? "Showing students in your assigned batches — " : ""}
            {isToday ? "Marking for today — " : "Viewing "}
            <span className="font-semibold text-slate-700">
              {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-IN", {
                weekday: "short", day: "numeric", month: "long", year: "numeric"
              })}
            </span>
          </p>
        </div>
        {isToday && (
          <span className="self-start sm:self-auto px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold border border-emerald-200 animate-pulse">
            ● Live
          </span>
        )}
      </div>

      {/* Filter Bar */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Date</label>
          <input
            type="date"
            className="input-base"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Batch</label>
          <select
            className="input-base"
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
          >
            <option value="">All Batches</option>
            {batches.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Search Student</label>
          <input
            type="text"
            className="input-base"
            placeholder="Search by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-soft text-center">
          <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
          <p className="text-xs font-semibold text-slate-500 mt-0.5 uppercase tracking-wider">Total</p>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-emerald-100/40 p-4 shadow-soft text-center">
          <p className="text-2xl font-bold text-emerald-700">{stats.present}</p>
          <p className="text-xs font-semibold text-emerald-600 mt-0.5 uppercase tracking-wider">Present</p>
        </div>
        <div className="rounded-xl border border-rose-200 bg-gradient-to-br from-rose-50 to-rose-100/40 p-4 shadow-soft text-center">
          <p className="text-2xl font-bold text-rose-700">{stats.absent}</p>
          <p className="text-xs font-semibold text-rose-600 mt-0.5 uppercase tracking-wider">Absent</p>
        </div>
        <div className="rounded-xl border border-amber-200 bg-gradient-to-br from-amber-50 to-amber-100/40 p-4 shadow-soft text-center">
          <p className="text-2xl font-bold text-amber-700">{stats.pct}%</p>
          <p className="text-xs font-semibold text-amber-600 mt-0.5 uppercase tracking-wider">Attendance</p>
        </div>
      </div>

      {/* Attendance Progress Bar */}
      {stats.total > 0 && (
        <div className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-soft">
          <div className="flex justify-between text-xs font-semibold text-slate-600 mb-2">
            <span>Progress — {stats.total - stats.notMarked} / {stats.total} marked</span>
            <span className={stats.pct >= 75 ? "text-emerald-600" : stats.pct >= 50 ? "text-amber-600" : "text-rose-600"}>
              {stats.pct}% present
            </span>
          </div>
          <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                stats.pct >= 75 ? "bg-gradient-to-r from-emerald-400 to-emerald-600"
                : stats.pct >= 50 ? "bg-gradient-to-r from-amber-400 to-amber-500"
                : "bg-gradient-to-r from-rose-400 to-rose-500"
              }`}
              style={{ width: `${stats.pct}%` }}
            />
          </div>
        </div>
      )}

      {/* Bulk Actions */}
      <div className="flex flex-wrap gap-3 items-center">
        <span className="text-sm font-semibold text-slate-600">Bulk Mark:</span>
        <button
          type="button"
          disabled={bulkSaving || filteredStudents.length === 0}
          onClick={() => markAll(true)}
          className="flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-semibold px-4 py-2 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>✓</span> All Present
        </button>
        <button
          type="button"
          disabled={bulkSaving || filteredStudents.length === 0}
          onClick={() => markAll(false)}
          className="flex items-center gap-2 rounded-xl bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white text-sm font-semibold px-4 py-2 shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>✕</span> All Absent
        </button>
        {bulkSaving && (
          <span className="text-sm text-slate-500 animate-pulse">Saving…</span>
        )}
        {successMsg && (
          <span className="text-sm font-medium text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
            ✓ {successMsg}
          </span>
        )}
      </div>

      {/* Error */}
      {actionError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 flex items-center gap-2">
          <span>⚠️</span> {actionError}
        </div>
      )}

      {/* Student Cards */}
      <div className="space-y-2.5 stagger-children">
        {filteredStudents.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-4xl mb-3">📋</p>
            <p className="font-semibold text-slate-700">No students found</p>
            <p className="text-sm text-slate-500 mt-1">Try changing the batch or search query</p>
          </div>
        ) : (
          filteredStudents.map((student) => {
            const name = student.fullName || student.name || "—";
            const record = attendanceByStudentId.get(student.id);
            const isSaving = savingStudentId === student.id;
            const isPresent = record?.present === true;
            const isAbsent = record && record.present === false;
            const notMarked = !record;

            let cardBorder = "border-slate-200";
            if (isPresent) cardBorder = "border-emerald-300";
            if (isAbsent) cardBorder = "border-rose-300";

            return (
              <div
                key={student.id}
                className={`attendance-card flex flex-col gap-3 rounded-2xl border-2 bg-white px-5 py-4 shadow-soft transition-all duration-200 hover:shadow-medium sm:flex-row sm:items-center sm:justify-between ${cardBorder} ${
                  isPresent ? "bg-emerald-50/30" : isAbsent ? "bg-rose-50/30" : ""
                }`}
              >
                {/* Left — Avatar + Info */}
                <div className="flex items-center gap-4">
                  <div className={`h-11 w-11 shrink-0 rounded-full bg-gradient-to-br ${avatarColor(name)} flex items-center justify-center shadow-sm`}>
                    <span className="text-sm font-bold text-white">{getInitials(name)}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 leading-tight">{name}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                      {student.batch && (
                        <span className="text-xs text-slate-500">🎓 {student.batch}</span>
                      )}
                      {student.course && (
                        <span className="text-xs text-slate-500">📖 {student.course}</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right — Status Badge + Buttons */}
                <div className="flex items-center gap-3 sm:ml-auto">
                  {/* Status badge */}
                  <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold border ${
                    isPresent
                      ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                      : isAbsent
                      ? "bg-rose-100 text-rose-700 border-rose-200"
                      : "bg-slate-100 text-slate-500 border-slate-200"
                  }`}>
                    {isPresent ? "✓ Present" : isAbsent ? "✕ Absent" : "— Not Marked"}
                  </span>

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={isSaving || bulkSaving}
                      onClick={() => markStudent(student.id, true)}
                      className={`h-9 w-9 flex items-center justify-center rounded-xl text-sm font-bold transition-all shadow-sm ${
                        isPresent
                          ? "bg-emerald-600 text-white ring-2 ring-emerald-300 ring-offset-1"
                          : "bg-emerald-100 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                      title="Mark Present"
                    >
                      {isSaving ? "…" : "✓"}
                    </button>
                    <button
                      type="button"
                      disabled={isSaving || bulkSaving}
                      onClick={() => markStudent(student.id, false)}
                      className={`h-9 w-9 flex items-center justify-center rounded-xl text-sm font-bold transition-all shadow-sm ${
                        isAbsent
                          ? "bg-rose-600 text-white ring-2 ring-rose-300 ring-offset-1"
                          : "bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                      title="Mark Absent"
                    >
                      {isSaving ? "…" : "✕"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
