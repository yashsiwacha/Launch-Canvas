import MiniBarChart from "../components/MiniBarChart";
import StatCard from "../components/StatCard";
import { admissionsByMonth, collectionsByMonth, kpis } from "../data/mockData";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <section className="space-y-8 fade-in-up">
      {/* Header */}
      <div className="mb-2">
        <h1 className="text-3xl font-bold text-gradient mb-1">Dashboard Overview</h1>
        <p className="text-slate-600">Welcome back! Here's your institute's performance at a glance.</p>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5 animate-fade-in">
        <div className="scale-in" style={{ animationDelay: "0s" }}>
          <StatCard 
            title="Total Students" 
            value={kpis.totalStudents} 
            tone="blue"
          />
        </div>
        <div className="scale-in" style={{ animationDelay: "0.05s" }}>
          <StatCard 
            title="Pending Fees" 
            value={`₹${kpis.pendingFees.toLocaleString("en-IN")}`} 
            tone="red"
          />
        </div>
        <div className="scale-in" style={{ animationDelay: "0.1s" }}>
          <StatCard 
            title="New Leads" 
            value={kpis.newLeads} 
            tone="amber"
          />
        </div>
        <div className="scale-in" style={{ animationDelay: "0.15s" }}>
          <StatCard 
            title="Today's Attendance" 
            value={kpis.todayAttendance} 
            tone="green"
          />
        </div>
        <div className="scale-in" style={{ animationDelay: "0.2s" }}>
          <StatCard 
            title="Monthly Revenue" 
            value={`₹${kpis.monthRevenue.toLocaleString("en-IN")}`} 
            tone="purple"
          />
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="fade-in-left" style={{ animationDelay: "0.3s" }}>
          <MiniBarChart title="Monthly Admissions" data={admissionsByMonth} />
        </div>
        <div className="fade-in-right" style={{ animationDelay: "0.3s" }}>
          <MiniBarChart title="Fee Collections" data={collectionsByMonth} prefix="Rs " />
        </div>
      </div>

      {/* Impact Snapshot */}
      <div className="fade-in-up" style={{ animationDelay: "0.4s" }}>
        <div className="card-elevated rounded-2xl p-6 border-0">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-slate-900">📈 Owner Impact Snapshot</h3>
            <p className="text-sm text-slate-600 mt-1">This month's key actionable insights</p>
          </div>
          
          <div className="grid gap-4 md:grid-cols-3">
            {/* Recover Fees */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-rose-50 to-rose-100/50 border border-rose-200/50">
              <p className="text-3xl font-bold text-rose-600 mb-1">₹1,25,000</p>
              <p className="text-sm text-rose-700 font-medium">Can be recovered</p>
              <p className="text-xs text-rose-600 mt-2">By resolving due fees</p>
            </div>

            {/* Convert Leads */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100/50 border border-amber-200/50">
              <p className="text-3xl font-bold text-amber-600 mb-1">43</p>
              <p className="text-sm text-amber-700 font-medium">Open leads to convert</p>
              <p className="text-xs text-amber-600 mt-2">Ready for follow-up</p>
            </div>

            {/* Secure Renewals */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-50 to-emerald-100/50 border border-emerald-200/50">
              <p className="text-3xl font-bold text-emerald-600 mb-1">18</p>
              <p className="text-sm text-emerald-700 font-medium">Renewals due</p>
              <p className="text-xs text-emerald-600 mt-2">This week</p>
            </div>
          </div>

          <div className="mt-6 p-4 rounded-lg bg-blue-50/50 border border-blue-200/50">
            <p className="text-sm text-blue-900">
              💡 <span className="font-semibold">Quick Tip:</span> Focus on the top 5 leads and recovery calls to maximize this month's revenue.
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="fade-in-up" style={{ animationDelay: "0.5s" }}>
        <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            className="btn-primary w-full"
            onClick={() => navigate("/app/students")}
          >
            Add Student
          </button>
          <button
            type="button"
            className="btn-primary w-full"
            onClick={() => navigate("/app/leads")}
          >
            New Lead
          </button>
          <button
            type="button"
            className="btn-secondary w-full"
            onClick={() => navigate("/app/fees")}
          >
            Create Fee
          </button>
          <button
            type="button"
            className="btn-outline w-full"
            onClick={() => navigate("/app/notifications")}
          >
            View Reports
          </button>
        </div>
      </div>
    </section>
  );
}
