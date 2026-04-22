export default function DemoBanner() {
  return (
    <section className="rounded-xl border border-brand-200 bg-brand-50 p-4 shadow-sm">
      <p className="text-sm font-semibold text-brand-700">
        Built to increase admissions and reduce admin work.
      </p>
      <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
        <div className="rounded-lg bg-white p-3">
          <p className="text-slate-500">Recovered potential</p>
          <p className="text-lg font-bold text-slate-900">₹1,25,000</p>
        </div>
        <div className="rounded-lg bg-white p-3">
          <p className="text-slate-500">Leads not followed up</p>
          <p className="text-lg font-bold text-slate-900">43</p>
        </div>
        <div className="rounded-lg bg-white p-3">
          <p className="text-slate-500">Renewals due this week</p>
          <p className="text-lg font-bold text-slate-900">18</p>
        </div>
      </div>
    </section>
  );
}
