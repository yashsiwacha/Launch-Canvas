export default function StatCard({ title, value, tone = "slate", subtitle, icon: IconComponent }) {
  const toneClasses = {
    slate: {
      container: "border-slate-200/50 bg-white hover:bg-slate-50",
      text: "text-slate-900",
      label: "text-slate-500",
      accent: "text-slate-400"
    },
    blue: {
      container: "border-blue-200/50 bg-gradient-to-br from-blue-50/80 to-blue-100/40 hover:from-blue-50 hover:to-blue-100/60",
      text: "text-blue-900",
      label: "text-blue-600",
      accent: "text-blue-400"
    },
    green: {
      container: "border-emerald-200/50 bg-gradient-to-br from-emerald-50/80 to-emerald-100/40 hover:from-emerald-50 hover:to-emerald-100/60",
      text: "text-emerald-900",
      label: "text-emerald-600",
      accent: "text-emerald-400"
    },
    amber: {
      container: "border-amber-200/50 bg-gradient-to-br from-amber-50/80 to-amber-100/40 hover:from-amber-50 hover:to-amber-100/60",
      text: "text-amber-900",
      label: "text-amber-600",
      accent: "text-amber-400"
    },
    red: {
      container: "border-rose-200/50 bg-gradient-to-br from-rose-50/80 to-rose-100/40 hover:from-rose-50 hover:to-rose-100/60",
      text: "text-rose-900",
      label: "text-rose-600",
      accent: "text-rose-400"
    },
    purple: {
      container: "border-purple-200/50 bg-gradient-to-br from-purple-50/80 to-purple-100/40 hover:from-purple-50 hover:to-purple-100/60",
      text: "text-purple-900",
      label: "text-purple-600",
      accent: "text-purple-400"
    }
  };

  const styles = toneClasses[tone] || toneClasses.slate;

  return (
    <article 
      className={`
        group relative overflow-hidden rounded-2xl border p-6 
        shadow-soft hover:shadow-medium transition-all duration-300
        ${styles.container}
      `}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300 bg-gradient-to-br from-blue-400 to-purple-400" />
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <p className={`text-xs font-semibold uppercase tracking-wider ${styles.label}`}>
            {title}
          </p>
          {IconComponent && (
            <div className={`p-2 rounded-lg ${styles.accent} bg-current opacity-20`}>
              <IconComponent className={`w-5 h-5 ${styles.label}`} />
            </div>
          )}
        </div>
        
        <p className={`text-3xl font-bold ${styles.text} tracking-tight`}>
          {value}
        </p>
        
        {subtitle && (
          <p className={`mt-3 text-xs font-medium ${styles.label} opacity-75`}>
            {subtitle}
          </p>
        )}

        {/* Bottom accent line */}
        <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
          tone === 'blue' ? 'from-blue-400 to-blue-600' :
          tone === 'green' ? 'from-emerald-400 to-emerald-600' :
          tone === 'amber' ? 'from-amber-400 to-amber-600' :
          tone === 'red' ? 'from-rose-400 to-rose-600' :
          tone === 'purple' ? 'from-purple-400 to-purple-600' :
          'from-slate-400 to-slate-600'
        }`} />
      </div>
    </article>
  );
}
