export default function StatCard({ title, value, tone = "slate", subtitle }) {
  const toneClasses = {
    slate: "border-slate-200 bg-white",
    blue: "border-blue-200 bg-blue-50",
    green: "border-emerald-200 bg-emerald-50",
    amber: "border-amber-200 bg-amber-50",
    red: "border-rose-200 bg-rose-50"
  };

  return (
    <article className={`rounded-xl border p-4 shadow-sm ${toneClasses[tone]}`}>
      <p className="text-xs uppercase tracking-wider text-slate-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
      {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
    </article>
  );
}
