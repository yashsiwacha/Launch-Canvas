import MiniBarChart from "../components/MiniBarChart";
import StatCard from "../components/StatCard";
import { admissionsByMonth, collectionsByMonth, kpis } from "../data/mockData";

export default function DashboardPage() {
  return (
    <section className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard title="Total Students" value={kpis.totalStudents} tone="blue" />
        <StatCard title="Pending Fees" value={`₹${kpis.pendingFees.toLocaleString("en-IN")}`} tone="red" />
        <StatCard title="New Leads This Month" value={kpis.newLeads} tone="amber" />
        <StatCard title="Today's Attendance" value={kpis.todayAttendance} tone="green" />
        <StatCard title="Revenue This Month" value={`₹${kpis.monthRevenue.toLocaleString("en-IN")}`} tone="blue" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <MiniBarChart title="Monthly Admissions" data={admissionsByMonth} />
        <MiniBarChart title="Fee Collections" data={collectionsByMonth} prefix="Rs " />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900">Owner Impact Snapshot</h3>
        <p className="mt-2 text-sm text-slate-600">
          This month the team can recover <span className="font-bold text-rose-600">₹1,25,000</span> by resolving due fees,
          convert <span className="font-bold text-amber-600">43 open leads</span>, and secure
          <span className="font-bold text-emerald-600"> 18 renewals</span> due this week.
        </p>
      </div>
    </section>
  );
}
