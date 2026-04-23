import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";

const TYPE_COLORS = {
  ASSIGNMENT: { bg: "bg-violet-100", text: "text-violet-700", border: "border-violet-200", label: "Assignment" },
  NOTE:       { bg: "bg-sky-100",    text: "text-sky-700",    border: "border-sky-200",    label: "Note / Material" },
};

function getInitials(name = "") {
  return name.split(" ").slice(0,2).map(w => w[0]).join("").toUpperCase();
}

export default function AssignmentsPage() {
  const {
    assignments, students, fetchAssignments, createAssignment, deleteAssignment,
    isAdmin, isTeacher, isStudent, userBatch, userName
  } = useContext(AppContext);

  const [filterBatch, setFilterBatch] = useState(isStudent ? userBatch : "");
  const [filterType, setFilterType] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "", description: "", content: "", fileUrl: "", fileName: "",
    batch: "", type: "ASSIGNMENT", dueDate: ""
  });

  const batches = useMemo(
    () => [...new Set(students.map((s) => s.batch).filter(Boolean))],
    [students]
  );

  useEffect(() => {
    fetchAssignments(filterBatch || undefined, filterType || undefined);
  }, [fetchAssignments, filterBatch, filterType]);

  const filtered = useMemo(() => {
    if (!search.trim()) return assignments;
    const q = search.toLowerCase();
    return assignments.filter(
      (a) => a.title?.toLowerCase().includes(q) || a.batch?.toLowerCase().includes(q)
    );
  }, [assignments, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.batch || !form.type) { setError("Title, batch and type are required"); return; }
    setSaving(true); setError("");
    try {
      await createAssignment({
        title: form.title,
        description: form.description,
        content: form.content,
        fileUrl: form.fileUrl || null,
        fileName: form.fileName || null,
        batch: form.batch,
        type: form.type,
        dueDate: form.dueDate || null,
      });
      setShowForm(false);
      setForm({ title:"", description:"", content:"", fileUrl:"", fileName:"", batch:"", type:"ASSIGNMENT", dueDate:"" });
    } catch {
      setError("Failed to create. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this assignment?")) return;
    try { await deleteAssignment(id); } catch { alert("Failed to delete."); }
  };

  const canCreate = isAdmin || isTeacher;

  return (
    <section className="space-y-6 fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Assignments & Notes</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {isStudent ? `Your batch: ${userBatch || "—"} — download materials shared by teachers` :
             isTeacher ? "Manage your uploads for each batch" :
             "All assignments and notes across batches"}
          </p>
        </div>
        {canCreate && (
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2 self-start"
          >
            <span className="text-lg">{showForm ? "✕" : "+"}</span>
            {showForm ? "Cancel" : "Upload"}
          </button>
        )}
      </div>

      {/* Upload Form */}
      {showForm && canCreate && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft space-y-4 animate-fade-in"
        >
          <h3 className="font-bold text-slate-800">Upload Assignment / Note</h3>
          {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg px-3 py-2">{error}</p>}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Title *</label>
              <input className="input-base" placeholder="e.g. Wave Optics — Chapter 10" value={form.title}
                onChange={e => setForm(f => ({...f, title: e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Batch *</label>
              <select className="input-base" value={form.batch} onChange={e => setForm(f => ({...f, batch: e.target.value}))}>
                <option value="">Select batch</option>
                {batches.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Type *</label>
              <select className="input-base" value={form.type} onChange={e => setForm(f => ({...f, type: e.target.value}))}>
                <option value="ASSIGNMENT">Assignment</option>
                <option value="NOTE">Note / Material</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Description</label>
              <textarea className="input-base resize-none" rows={2} placeholder="Brief description for students…"
                value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Content / Notes</label>
              <textarea className="input-base resize-none font-mono text-xs" rows={4}
                placeholder="Paste text content, formulae, instructions…"
                value={form.content} onChange={e => setForm(f => ({...f, content: e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">File Link (Google Drive, etc.)</label>
              <input className="input-base" placeholder="https://drive.google.com/…" value={form.fileUrl}
                onChange={e => setForm(f => ({...f, fileUrl: e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">File Name (display)</label>
              <input className="input-base" placeholder="Chapter5_Notes.pdf" value={form.fileName}
                onChange={e => setForm(f => ({...f, fileName: e.target.value}))} />
            </div>
            {form.type === "ASSIGNMENT" && (
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Due Date</label>
                <input type="date" className="input-base" value={form.dueDate}
                  onChange={e => setForm(f => ({...f, dueDate: e.target.value}))} />
              </div>
            )}
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
              {saving ? "Uploading…" : "Upload"}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-outline">Cancel</button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft sm:grid-cols-3">
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Batch</label>
          <select className="input-base" value={filterBatch} onChange={e => setFilterBatch(e.target.value)}
            disabled={isStudent}>
            {!isStudent && <option value="">All Batches</option>}
            {batches.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Type</label>
          <select className="input-base" value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="">All Types</option>
            <option value="ASSIGNMENT">Assignments</option>
            <option value="NOTE">Notes</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Search</label>
          <input className="input-base" placeholder="Search title…" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total", value: filtered.length, color: "text-slate-900" },
          { label: "Assignments", value: filtered.filter(a=>a.type==="ASSIGNMENT").length, color: "text-violet-700" },
          { label: "Notes", value: filtered.filter(a=>a.type==="NOTE").length, color: "text-sky-700" },
        ].map(s => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-soft">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Cards */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-4xl mb-3">📚</p>
            <p className="font-semibold text-slate-700">No assignments or notes found</p>
            {canCreate && <p className="text-sm text-slate-500 mt-1">Click "Upload" to add one</p>}
          </div>
        ) : filtered.map((a) => {
          const t = TYPE_COLORS[a.type] || TYPE_COLORS.ASSIGNMENT;
          const isOverdue = a.dueDate && new Date(a.dueDate) < new Date() && a.type === "ASSIGNMENT";
          const isDueSoon = a.dueDate && !isOverdue && 
            (new Date(a.dueDate) - new Date()) < 3 * 24 * 3600 * 1000;

          return (
            <div key={a.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft hover:shadow-medium transition-all">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                {/* Left */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold border ${t.bg} ${t.text} ${t.border}`}>
                      {t.label}
                    </span>
                    <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                      {a.batch}
                    </span>
                    {a.dueDate && (
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold border ${
                        isOverdue ? "bg-rose-100 text-rose-700 border-rose-200" :
                        isDueSoon ? "bg-amber-100 text-amber-700 border-amber-200" :
                        "bg-slate-100 text-slate-500 border-slate-200"
                      }`}>
                        {isOverdue ? "⚠ Overdue" : isDueSoon ? "⏰ Due Soon" : "📅 Due"} {new Date(a.dueDate + "T00:00:00").toLocaleDateString("en-IN", {day:"numeric",month:"short"})}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base leading-snug">{a.title}</h3>
                  {a.description && <p className="text-sm text-slate-600 mt-1">{a.description}</p>}
                  {a.content && (
                    <pre className="mt-2 text-xs text-slate-600 font-mono bg-slate-50 rounded-lg p-3 whitespace-pre-wrap border border-slate-100 max-h-32 overflow-y-auto">
                      {a.content}
                    </pre>
                  )}
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
                    {a.teacher && (
                      <span className="flex items-center gap-1">
                        <span className="h-5 w-5 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-bold text-xs">
                          {getInitials(a.teacher.fullName)}
                        </span>
                        {a.teacher.fullName}
                      </span>
                    )}
                    {a.createdAt && (
                      <span>• {new Date(a.createdAt).toLocaleDateString("en-IN", {day:"numeric",month:"short",year:"numeric"})}</span>
                    )}
                  </div>
                </div>

                {/* Right — actions */}
                <div className="flex items-center gap-2 shrink-0">
                  {a.fileUrl && (
                    <a
                      href={a.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold px-3 py-2 transition-all shadow-sm"
                    >
                      ⬇ {a.fileName || "Download"}
                    </a>
                  )}
                  {(isAdmin || (isTeacher && a.teacher?.fullName === userName)) && (
                    <button
                      onClick={() => handleDelete(a.id)}
                      className="h-8 w-8 flex items-center justify-center rounded-xl bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white text-sm font-bold transition-all"
                      title="Delete"
                    >✕</button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
