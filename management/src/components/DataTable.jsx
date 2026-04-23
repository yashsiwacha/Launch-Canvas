export default function DataTable({ columns, rows, actions }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/50 bg-white shadow-soft hover:shadow-medium transition-shadow duration-300">
      {/* Responsive wrapper for mobile */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          {/* Table Header */}
          <thead>
            <tr className="border-b border-slate-100/50 bg-gradient-to-r from-slate-50 to-slate-100/50">
              {columns.map((col) => (
                <th 
                  key={col.key} 
                  className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-slate-600 first:pl-6"
                >
                  {col.label}
                </th>
              ))}
              {actions && <th className="px-6 py-4 font-semibold text-xs uppercase tracking-wider text-slate-600">Actions</th>}
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-slate-100">
            {rows.length > 0 ? (
              rows.map((row, idx) => (
                <tr 
                  key={row.id || row.receiptNo || idx} 
                  className="hover:bg-blue-50/40 transition-colors duration-150 group"
                >
                  {columns.map((col) => (
                    <td 
                      key={col.key} 
                      className="px-6 py-4 text-slate-700 font-medium first:pl-6"
                    >
                      <span className="text-slate-900">
                        {row[col.key]}
                      </span>
                    </td>
                  ))}
                  {actions && (
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-2">
                        {actions(row)}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td 
                  colSpan={columns.length + (actions ? 1 : 0)} 
                  className="px-6 py-8 text-center text-slate-500"
                >
                  <div className="flex flex-col items-center justify-center gap-2">
                    <span className="text-2xl">📭</span>
                    <p className="font-medium">No data available</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {rows.length > 0 && (
        <div className="border-t border-slate-100 bg-slate-50/50 px-6 py-3 text-xs text-slate-600 font-medium">
          Showing <span className="font-semibold text-slate-900">{rows.length}</span> {rows.length === 1 ? 'record' : 'records'}
        </div>
      )}
    </div>
  );
}
