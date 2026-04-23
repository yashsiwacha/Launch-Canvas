import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";

function getInitials(name = "") {
  return name.split(" ").slice(0,2).map(w => w[0]).join("").toUpperCase();
}

function avatarColor(name = "") {
  const colors = ["from-violet-400 to-purple-600","from-sky-400 to-blue-600","from-emerald-400 to-teal-600","from-amber-400 to-orange-600","from-rose-400 to-pink-600"];
  let h = 0;
  for (let c of name) h = (h * 31 + c.charCodeAt(0)) % colors.length;
  return colors[h];
}

export default function BatchTeacherPage() {
  const {
    batchTeachers, teachers, students,
    fetchBatchTeachers, assignTeacherToBatch, unassignTeacher,
    isAdmin
  } = useContext(AppContext);

  const [assigning, setAssigning] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const batches = useMemo(
    () => [...new Set(students.map((s) => s.batch).filter(Boolean))],
    [students]
  );

  useEffect(() => {
    fetchBatchTeachers();
  }, [fetchBatchTeachers]);

  // Group by batch for display
  const byBatch = useMemo(() => {
    const map = {};
    batches.forEach(b => { map[b] = []; });
    batchTeachers.forEach(bt => {
      const b = bt.batch;
      if (!map[b]) map[b] = [];
      map[b].push(bt);
    });
    return map;
  }, [batchTeachers, batches]);

  const flash = (msg) => {
    setSuccess(msg);
    setTimeout(() => setSuccess(""), 2500);
  };

  const handleAssign = async () => {
    if (!selectedTeacher || !selectedBatch) { setError("Select both teacher and batch"); return; }
    setAssigning(true); setError("");
    try {
      await assignTeacherToBatch(Number(selectedTeacher), selectedBatch);
      flash(`Assigned successfully!`);
      setSelectedTeacher(""); setSelectedBatch("");
    } catch (err) {
      setError(err?.response?.data?.message || "Assignment failed. Might already be assigned.");
    } finally {
      setAssigning(false);
    }
  };

  const handleUnassign = async (teacherId, batch) => {
    if (!window.confirm("Remove this teacher from batch?")) return;
    try {
      await unassignTeacher(teacherId, batch);
      flash("Removed successfully");
    } catch {
      alert("Failed to remove.");
    }
  };

  if (!isAdmin) {
    return (
      <div className="text-center py-20">
        <p className="text-4xl mb-4">🔒</p>
        <p className="text-lg font-semibold text-slate-700">Admin access only</p>
        <p className="text-sm text-slate-500 mt-1">Only admins can manage batch-teacher assignments</p>
      </div>
    );
  }

  return (
    <section className="space-y-6 fade-in-up">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Batch → Teacher Assignment</h2>
        <p className="text-sm text-slate-500 mt-0.5">Assign teachers to batches so they can mark attendance and upload materials</p>
      </div>

      {/* Success flash */}
      {success && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 text-sm font-semibold">
          ✓ {success}
        </div>
      )}

      {/* Assign Panel */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
        <h3 className="font-bold text-slate-800 mb-4">New Assignment</h3>
        {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg px-3 py-2 mb-3">{error}</p>}
        <div className="flex flex-col sm:flex-row gap-3 items-end">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Teacher</label>
            <select className="input-base" value={selectedTeacher} onChange={e => setSelectedTeacher(e.target.value)}>
              <option value="">Select teacher</option>
              {teachers.map(t => (
                <option key={t.id} value={t.id}>{t.fullName || t.email} ({t.email})</option>
              ))}
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Batch</label>
            <select className="input-base" value={selectedBatch} onChange={e => setSelectedBatch(e.target.value)}>
              <option value="">Select batch</option>
              {batches.map(b => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <button
            onClick={handleAssign}
            disabled={assigning || !selectedTeacher || !selectedBatch}
            className="btn-primary disabled:opacity-50 whitespace-nowrap self-end"
          >
            {assigning ? "Assigning…" : "Assign →"}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-soft">
          <p className="text-2xl font-bold text-slate-900">{batches.length}</p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">Batches</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-soft">
          <p className="text-2xl font-bold text-brand-700">{teachers.length}</p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">Teachers</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-soft">
          <p className="text-2xl font-bold text-emerald-700">{batchTeachers.length}</p>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">Assignments</p>
        </div>
      </div>

      {/* Teachers overview */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-soft overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
          <h3 className="font-bold text-slate-800">Teacher Overview</h3>
          <span className="text-xs text-slate-500">{teachers.length} teachers</span>
        </div>
        <div className="divide-y divide-slate-100">
          {teachers.length === 0 ? (
            <p className="text-center py-8 text-slate-500 text-sm">No teachers found</p>
          ) : teachers.map(teacher => {
            const assigned = batchTeachers.filter(bt => bt.teacher?.id === teacher.id);
            return (
              <div key={teacher.id} className="flex items-center gap-4 px-5 py-3">
                <div className={`h-9 w-9 rounded-full bg-gradient-to-br ${avatarColor(teacher.fullName || teacher.email)} flex items-center justify-center text-white text-sm font-bold shrink-0`}>
                  {getInitials(teacher.fullName || teacher.email)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-900 text-sm">{teacher.fullName || teacher.email}</p>
                  <p className="text-xs text-slate-500">{teacher.email}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {assigned.length === 0 ? (
                    <span className="text-xs text-slate-400 italic">No batches</span>
                  ) : assigned.map(bt => (
                    <span key={bt.id} className="inline-flex items-center gap-1 rounded-full bg-brand-100 text-brand-700 border border-brand-200 text-xs font-semibold px-2.5 py-0.5">
                      {bt.batch}
                      <button
                        onClick={() => handleUnassign(teacher.id, bt.batch)}
                        className="ml-0.5 h-3.5 w-3.5 flex items-center justify-center rounded-full hover:bg-rose-600 hover:text-white text-brand-400 text-xs transition-all"
                        title="Remove"
                      >✕</button>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Batch view */}
      <div>
        <h3 className="font-bold text-slate-800 mb-3">By Batch</h3>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {batches.map(batch => {
            const assigned = byBatch[batch] || [];
            return (
              <div key={batch} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-slate-900">{batch}</h4>
                  <span className="rounded-full bg-brand-100 text-brand-700 text-xs font-bold px-2.5 py-0.5">
                    {assigned.length} teacher{assigned.length !== 1 ? "s" : ""}
                  </span>
                </div>
                {assigned.length === 0 ? (
                  <p className="text-sm text-slate-400 italic">No teacher assigned</p>
                ) : (
                  <div className="space-y-2">
                    {assigned.map(bt => (
                      <div key={bt.id} className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 border border-slate-100">
                        <div className="flex items-center gap-2">
                          <div className={`h-7 w-7 rounded-full bg-gradient-to-br ${avatarColor(bt.teacher?.fullName || "")} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                            {getInitials(bt.teacher?.fullName || bt.teacher?.email || "?")}
                          </div>
                          <span className="text-sm font-semibold text-slate-700">{bt.teacher?.fullName || bt.teacher?.email}</span>
                        </div>
                        <button
                          onClick={() => handleUnassign(bt.teacher?.id, bt.batch)}
                          className="h-6 w-6 flex items-center justify-center rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-600 hover:text-white text-xs font-bold transition-all"
                          title="Remove"
                        >✕</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
