export default function LandingPage() {
  const imsLoginUrl = import.meta.env.VITE_IMS_LOGIN_URL || "http://localhost:5175/login";

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-brand-600">LaunchCanvas</div>
          <div className="hidden md:flex space-x-8">
            <a href="#features" className="text-slate-700 hover:text-brand-600">Features</a>
            <a href="#pricing" className="text-slate-700 hover:text-brand-600">Pricing</a>
            <a href="#contact" className="text-slate-700 hover:text-brand-600">Contact</a>
          </div>
          <div className="space-x-4">
            <a href={imsLoginUrl} className="text-slate-700 hover:text-brand-600">IMS Login</a>
            <a href="#pricing" className="text-slate-700 hover:text-brand-600">Pricing</a>
            <a href="#contact" className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700">Book Demo</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-brand-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-slate-900 mb-6">
            Grow Admissions Faster with a Dedicated Coaching CRM
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            LaunchCanvas is your marketing and admissions engine for counseling follow-ups, inquiry tracking,
            conversion analytics, and campaign visibility. Turn inquiries into enrollments with zero chaos.
          </p>
          <div className="space-x-4">
            <a href="#contact" className="inline-block bg-brand-600 text-white px-6 py-3 rounded-lg hover:bg-brand-700 font-semibold">
              Book Free Demo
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
                title: "Lead Funnel Analytics",
                desc: "Track inquiry-to-admission conversion by source, counselor, and campaign in real time."
              },
              {
                icon: "👥",
                title: "Counselor Pipeline",
                desc: "Run structured follow-ups with clear stages, owner tracking, and daily call tasks."
              },
              {
                icon: "🎓",
                title: "Admission Workflows",
                desc: "Generate offers, capture documents, and move admitted students into your ERP flow."
              },
              {
                icon: "💰",
                title: "Campaign ROI",
                desc: "Measure spend, CPL, and enrollment contribution for each marketing channel."
              },
              {
                icon: "📋",
                title: "Daily Calling Queue",
                desc: "Auto-prioritized callbacks to keep your team focused on the hottest opportunities."
              },
              {
                icon: "🔔",
                title: "Auto Follow-Up Nudges",
                desc: "Never miss a lead with reminder nudges over WhatsApp, SMS, and email workflows."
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
          <h2 className="text-4xl font-bold text-center mb-12 text-slate-900">Why Coaching Founders Choose LaunchCanvas</h2>
          <div className="space-y-4">
            {[
              "Increase admission conversions with a disciplined follow-up engine",
              "Cut lead leakage with counselor accountability and SLA reminders",
              "Track every marketing rupee to optimize high-performing channels",
              "Run faster admission cycles with document and counseling workflows",
              "Manage the complete admissions team from mobile dashboards",
              "Scale from one center to multi-branch operations with clean reporting"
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
              { name: "Starter", price: "₹2,499", students: "Up to 300 monthly leads", features: ["Lead Funnel", "Counselor Tasks", "Source Tracking", "Email Support"] },
              { name: "Growth", price: "₹4,999", students: "Up to 1200 monthly leads", features: ["All Starter Features", "Campaign ROI", "Advanced Automation", "Priority Support", "WhatsApp Nudges"], highlight: true },
              { name: "Enterprise", price: "Custom", students: "Unlimited leads", features: ["All Features", "Multi-Branch Dashboards", "API Integrations", "Dedicated CSM", "White Label Option"] }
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
          <h2 className="text-4xl font-bold mb-6">Ready to Fill More Seats This Session?</h2>
          <p className="text-xl mb-8 opacity-90">Use LaunchCanvas for marketing and admissions, then run your institute operations at ims.launchcanvas.</p>
          <a href={imsLoginUrl} className="inline-block bg-white text-brand-600 px-8 py-3 rounded-lg font-semibold hover:bg-slate-100">
            Open IMS
          </a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Book Your Demo</h2>
          <p className="text-slate-600 text-lg mb-8">
            See how LaunchCanvas can improve counselor productivity and increase inquiry-to-admission conversion.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href="mailto:sales@launchcanvas.com"
              className="rounded-lg border-2 border-brand-600 text-brand-700 py-3 px-6 font-semibold hover:bg-brand-50"
            >
              sales@launchcanvas.com
            </a>
            <a
              href="tel:+919999999999"
              className="rounded-lg bg-brand-600 text-white py-3 px-6 font-semibold hover:bg-brand-700"
            >
              Call +91 99999 99999
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">LaunchCanvas</h3>
              <p className="text-sm">LaunchCanvas marketing and admissions website for coaching businesses.</p>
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
            <p>&copy; 2026 LaunchCanvas. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
