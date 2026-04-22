import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function AttendancePage() {
  const { attendance, toggleAttendance } = useContext(AppContext);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Daily Attendance</h2>
        <p className="text-sm text-slate-600">Mark student attendance in one click.</p>
      </div>

      <div className="space-y-3">
        {attendance.map((entry) => (
          <div
            key={entry.id}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
          >
            <div>
              <p className="font-semibold text-slate-900">{entry.name}</p>
              <p className="text-sm text-slate-600">Batch: {entry.batch}</p>
            </div>
            <button
              onClick={() => toggleAttendance(entry.id)}
              className={`rounded-md px-4 py-2 text-sm font-semibold text-white ${
                entry.present ? "bg-emerald-600" : "bg-rose-600"
              }`}
            >
              {entry.present ? "Present" : "Absent"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
