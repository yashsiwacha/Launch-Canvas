export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-brand-600">Launch Canvas</div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="text-slate-700 hover:text-brand-600">Features</a>
            <a href="#pricing" className="text-slate-700 hover:text-brand-600">Pricing</a>
            <a href="#contact" className="text-slate-700 hover:text-brand-600">Contact</a>
          </div>
          <div className="space-x-4">
            <a href="/login" className="text-slate-700 hover:text-brand-600">Sign In</a>
            <a href="/login" className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">Get Started</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-brand-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Manage Your Coaching Institute with Ease
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Complete student management, fee tracking, attendance, and lead management in one powerful platform.
            Transform your coaching institute into a data-driven business.
          </p>
          <div className="space-x-4">
            <a href="/login" className="inline-block bg-brand-600 text-white px-6 py-3 rounded-lg hover:bg-brand-700 font-semibold">
              Start Free Trial
            </a>
            <a href="#features" className="inline-block border-2 border-brand-600 text-brand-600 px-6 py-3 rounded-lg hover:bg-brand-50">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">Powerful Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "📊",
                title: "Dashboard Analytics",
                desc: "Real-time insights into admissions, revenue, pending fees, and attendance metrics."
              },
              {
                icon: "👥",
                title: "Lead Management",
                desc: "Track inquiries, follow-ups, and convert leads to admissions with our CRM pipeline."
              },
              {
                icon: "🎓",
                title: "Student Management",
                desc: "Maintain detailed student profiles, courses, batches, and guardian information."
              },
              {
                icon: "💰",
                title: "Fee Management",
                desc: "Create fee plans, track payments, manage installments, and send reminders automatically."
              },
              {
                icon: "📋",
                title: "Attendance Tracking",
                desc: "Mark daily attendance, generate reports, and identify attendance patterns."
              },
              {
                icon: "🔔",
                title: "Smart Notifications",
                desc: "Automated reminders for fee dues, announcements, and important updates."
              }
            ].map((feature, i) => (
              <div key={i} className="border border-slate-200 rounded-lg p-6 hover:shadow-lg transition">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">Why Institute Owners Choose Us</h2>
          <div className="space-y-4">
            {[
              "Increase fee collections by 40% with automated reminders",
              "Reduce admin time by 60% through automation",
              "Convert more leads with efficient CRM management",
              "Get actionable insights from real-time analytics",
              "Mobile-friendly design for managing on-the-go",
              "Secure and scalable architecture trusted by hundreds of institutes"
            ].map((benefit, i) => (
              <div key={i} className="flex items-center space-x-4 p-4 bg-white rounded-lg border border-slate-200">
                <div className="text-2xl">✓</div>
                <p className="text-slate-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Starter", price: "₹2,999", students: "Up to 100 students", features: ["Basic Dashboard", "Student Management", "Fee Tracking", "Email Support"] },
              { name: "Professional", price: "₹5,999", students: "Up to 500 students", features: ["All Starter Features", "Lead CRM", "Attendance Analytics", "Priority Support", "SMS Reminders"], highlight: true },
              { name: "Enterprise", price: "Custom", students: "Unlimited", features: ["All Features", "Custom Integration", "Dedicated Support", "Staff Roles", "White Label Option"] }
            ].map((plan, i) => (
              <div key={i} className={`rounded-lg border-2 p-8 ${plan.highlight ? "border-brand-600 bg-brand-50 shadow-lg" : "border-slate-200"}`}>
                {plan.highlight && <div className="text-sm font-semibold text-brand-600 mb-2">POPULAR</div>}
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-brand-600 mb-2">{plan.price}<span className="text-sm text-slate-600">/month</span></div>
                <p className="text-slate-600 mb-6">{plan.students}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center space-x-2">
                      <span className="text-brand-600">✓</span>
                      <span className="text-slate-700">{f}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-2 rounded-lg font-semibold ${plan.highlight ? "bg-brand-600 text-white hover:bg-brand-700" : "border-2 border-slate-300 text-slate-900 hover:border-brand-600"}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-brand-600 to-brand-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Coaching Institute?</h2>
          <p className="text-xl mb-8 opacity-90">Join hundreds of institutes that are using Launch Canvas to streamline operations and grow revenue.</p>
          <a href="/login" className="inline-block bg-white text-brand-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100">
            Start Your Free Trial Today
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">Launch Canvas</h3>
              <p className="text-sm">The all-in-one platform for coaching institutes.</p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-2 text-sm"><li><a href="#features" className="hover:text-white">Features</a></li><li><a href="#pricing" className="hover:text-white">Pricing</a></li></ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-white">About</a></li><li><a href="#" className="hover:text-white">Blog</a></li></ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm"><li><a href="#" className="hover:text-white">Privacy</a></li><li><a href="#" className="hover:text-white">Terms</a></li></ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-sm text-center">
            <p>&copy; 2026 Launch Canvas. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
