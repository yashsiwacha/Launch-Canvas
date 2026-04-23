import { useContext, useEffect, useMemo, useState } from "react";
import { AppContext } from "../context/AppContext";

const DAYS = ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"];
const DAY_SHORT = { MONDAY:"Mon", TUESDAY:"Tue", WEDNESDAY:"Wed", THURSDAY:"Thu", FRIDAY:"Fri", SATURDAY:"Sat", SUNDAY:"Sun" };

const DAY_COLORS = [
  "from-violet-50 to-violet-100/50 border-violet-200",
  "from-sky-50 to-sky-100/50 border-sky-200",
  "from-emerald-50 to-emerald-100/50 border-emerald-200",
  "from-amber-50 to-amber-100/50 border-amber-200",
  "from-rose-50 to-rose-100/50 border-rose-200",
  "from-pink-50 to-pink-100/50 border-pink-200",
  "from-slate-50 to-slate-100/50 border-slate-200",
];

function fmtTime(t) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2,"0")} ${ampm}`;
}

export default function TimetablePage() {
  const {
    timetable, students, teachers,
    fetchTimetable, createTimetableEntry, deleteTimetableEntry,
    isAdmin, isTeacher, isStudent, userBatch, userId,
    fetchBatchTeachers
  } = useContext(AppContext);

  const [filterBatch, setFilterBatch] = useState(isStudent ? userBatch : "");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    dayOfWeek: "MONDAY", startTime: "08:00", endTime: "09:00",
    subject: "", batch: "", room: "", teacherId: ""
  });

  const batches = useMemo(
    () => [...new Set(students.map((s) => s.batch).filter(Boolean))],
    [students]
  );

  useEffect(() => {
    fetchTimetable(filterBatch || undefined);
    if ((isAdmin || !isTeacher) && teachers.length === 0) {
      fetchBatchTeachers();
    }
  }, [fetchTimetable, filterBatch]);

  // Group timetable entries by day
  const byDay = useMemo(() => {
    const map = {};
    DAYS.forEach(d => { map[d] = []; });
    timetable.forEach(entry => {
      if (map[entry.dayOfWeek]) {
        map[entry.dayOfWeek].push(entry);
      }
    });
    // Sort each day by startTime
    DAYS.forEach(d => {
      map[d].sort((a,b) => (a.startTime || "").localeCompare(b.startTime || ""));
    });
    return map;
  }, [timetable]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.subject || !form.batch) { setError("Subject and batch are required"); return; }
    setSaving(true); setError("");
    try {
      await createTimetableEntry({
        dayOfWeek: form.dayOfWeek,
        startTime: form.startTime,
        endTime: form.endTime,
        subject: form.subject,
        batch: form.batch,
        room: form.room || null,
        teacherId: form.teacherId ? Number(form.teacherId) : null,
      });
      setShowForm(false);
      setForm({ dayOfWeek:"MONDAY", startTime:"08:00", endTime:"09:00", subject:"", batch:"", room:"", teacherId:"" });
    } catch {
      setError("Failed to create entry. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Remove this class slot?")) return;
    try { await deleteTimetableEntry(id); } catch { alert("Failed to delete."); }
  };

  const canManage = isAdmin;

  // Today's day for highlight
  const todayName = DAYS[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];

  return (
    <section className="space-y-6 fade-in-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Timetable</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {isStudent ? `Batch ${userBatch || "—"} weekly schedule` :
             isTeacher ? "Your weekly teaching schedule" :
             "All batches weekly schedule"}
          </p>
        </div>
        {canManage && (
          <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2 self-start">
            <span className="text-lg">{showForm ? "✕" : "+"}</span>
            {showForm ? "Cancel" : "Add Slot"}
          </button>
        )}
      </div>

      {/* Add form */}
      {showForm && canManage && (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft space-y-4"
        >
          <h3 className="font-bold text-slate-800">Add Class Slot</h3>
          {error && <p className="text-sm text-rose-600 bg-rose-50 rounded-lg px-3 py-2">{error}</p>}
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Day *</label>
              <select className="input-base" value={form.dayOfWeek} onChange={e => setForm(f=>({...f,dayOfWeek:e.target.value}))}>
                {DAYS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Start Time *</label>
              <input type="time" className="input-base" value={form.startTime}
                onChange={e => setForm(f=>({...f,startTime:e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">End Time *</label>
              <input type="time" className="input-base" value={form.endTime}
                onChange={e => setForm(f=>({...f,endTime:e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Subject *</label>
              <input className="input-base" placeholder="Physics / Maths…" value={form.subject}
                onChange={e => setForm(f=>({...f,subject:e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Batch *</label>
              <select className="input-base" value={form.batch} onChange={e => setForm(f=>({...f,batch:e.target.value}))}>
                <option value="">Select batch</option>
                {batches.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Room</label>
              <input className="input-base" placeholder="Room 101" value={form.room}
                onChange={e => setForm(f=>({...f,room:e.target.value}))} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Teacher</label>
              <select className="input-base" value={form.teacherId} onChange={e => setForm(f=>({...f,teacherId:e.target.value}))}>
                <option value="">Unassigned</option>
                {teachers.map(t => <option key={t.id} value={t.id}>{t.fullName || t.email}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
              {saving ? "Saving…" : "Add Slot"}
            </button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-outline">Cancel</button>
          </div>
        </form>
      )}

      {/* Batch filter */}
      {!isStudent && (
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setFilterBatch("")}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold border transition-all ${
              filterBatch === "" ? "bg-brand-600 text-white border-brand-600 shadow-sm" : "bg-white text-slate-600 border-slate-200 hover:border-brand-300"
            }`}
          >All</button>
          {batches.map(b => (
            <button
              key={b}
              onClick={() => setFilterBatch(b)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold border transition-all ${
                filterBatch === b ? "bg-brand-600 text-white border-brand-600 shadow-sm" : "bg-white text-slate-600 border-slate-200 hover:border-brand-300"
              }`}
            >{b}</button>
          ))}
        </div>
      )}

      {/* Weekly Grid */}
      {timetable.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="text-4xl mb-3">🗓️</p>
          <p className="font-semibold text-slate-700">No classes scheduled yet</p>
          {canManage && <p className="text-sm text-slate-500 mt-1">Click "Add Slot" to set up the timetable</p>}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {DAYS.map((day, idx) => {
            const entries = byDay[day] || [];
            const isToday = day === todayName;
            if (!entries.length && !isToday) return null;
            return (
              <div
                key={day}
                className={`rounded-2xl border bg-gradient-to-br shadow-soft overflow-hidden ${DAY_COLORS[idx]} ${
                  isToday ? "ring-2 ring-brand-400/50 shadow-medium" : ""
                }`}
              >
                {/* Day header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-current/10">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">{DAY_SHORT[day]}</span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">{day}</span>
                  </div>
                  {isToday && (
                    <span className="rounded-full bg-brand-600 text-white text-xs font-bold px-2 py-0.5 shadow-sm">Today</span>
                  )}
                  <span className="text-xs text-slate-500">{entries.length} class{entries.length !== 1 ? "es" : ""}</span>
                </div>

                {/* Slots */}
                <div className="p-3 space-y-2">
                  {entries.length === 0 && (
                    <p className="text-xs text-slate-400 text-center py-3">No classes</p>
                  )}
                  {entries.map(entry => (
                    <div
                      key={entry.id}
                      className="flex items-start gap-3 rounded-xl bg-white/70 backdrop-blur-sm border border-white/50 p-3 shadow-sm group"
                    >
                      {/* Time */}
                      <div className="shrink-0 text-center min-w-[52px]">
                        <p className="text-xs font-bold text-slate-700">{fmtTime(entry.startTime)}</p>
                        <div className="my-0.5 h-px bg-slate-200" />
                        <p className="text-xs text-slate-500">{fmtTime(entry.endTime)}</p>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-900 text-sm truncate">{entry.subject}</p>
                        <div className="flex flex-wrap gap-x-2 gap-y-0.5 mt-0.5">
                          <span className="text-xs text-slate-600">{entry.batch}</span>
                          {entry.room && <span className="text-xs text-slate-500">· {entry.room}</span>}
                          {entry.teacher && (
                            <span className="text-xs text-slate-500">· {entry.teacher.fullName || entry.teacher.email}</span>
                          )}
                        </div>
                      </div>

                      {/* Delete */}
                      {canManage && (
                        <button
                          onClick={() => handleDelete(entry.id)}
                          className="opacity-0 group-hover:opacity-100 h-6 w-6 flex items-center justify-center rounded-lg bg-rose-100 hover:bg-rose-600 text-rose-700 hover:text-white text-xs font-bold transition-all shrink-0"
                          title="Remove slot"
                        >✕</button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
