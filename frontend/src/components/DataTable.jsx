export default function DataTable({ columns, rows, actions }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 font-semibold">
                {col.label}
              </th>
            ))}
            {actions ? <th className="px-4 py-3">Actions</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id || row.receiptNo} className="border-t border-slate-100">
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-slate-700">
                  {row[col.key]}
                </td>
              ))}
              {actions ? (
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">{actions(row)}</div>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
