export default function MiniBarChart({ title, data, prefix = "" }) {
  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
      <div className="mt-4 grid grid-cols-6 gap-3">
        {data.map((item) => (
          <div key={item.month} className="flex flex-col items-center">
            <div className="mb-2 text-[11px] text-slate-500">
              {prefix}
              {item.value.toLocaleString("en-IN")}
            </div>
            <div className="flex h-36 w-full items-end rounded bg-slate-100 px-1">
              <div
                className="w-full rounded-t bg-brand-500"
                style={{ height: `${(item.value / maxValue) * 100}%` }}
              />
            </div>
            <div className="mt-2 text-xs font-semibold text-slate-600">{item.month}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
