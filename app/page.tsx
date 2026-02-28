'use client';

import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Hero Section */}
      <header className="relative bg-white border-b border-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-br from-blue-50/50 to-transparent pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-6 pt-20 pb-24 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-100 rounded-full mb-6">
              <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Agnos Assignment Demo</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter mb-6 leading-[0.9]">
              Real-time <span className="text-blue-600">Medical</span><br />
              Intake System.
            </h1>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/register"
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 hover:shadow-blue-500/30 hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center gap-3"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                </svg>
                Start Registration
              </Link>
              <Link
                href="/admin"
                className="px-8 py-4 bg-white border-2 border-gray-100 text-gray-600 font-bold rounded-2xl hover:border-blue-200 hover:text-blue-600 active:scale-[0.98] transition-all flex items-center gap-3"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Admin Dashboard
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full hidden lg:block overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute top-1/4 right-0 w-64 h-64 border-40 border-blue-100/30 rounded-full"></div>
        </div>
      </header>

      {/* Documentation Section */}
      <main className="max-w-7xl mx-auto px-6 py-20 pb-32">
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Left Side: Features & Flow */}
          <div className="lg:col-span-12">
            <h2 className="text-3xl font-black text-gray-900 mb-12 tracking-tight flex items-center gap-4">
              <span className="h-8 w-1.5 bg-blue-600 rounded-full"></span>
              App Architecture & Features
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Real-time Live Tracking</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  Every keystroke is synchronized to the admin dashboard using Pusher, allowing admins to see user intake data as it's typed.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Presence Queue</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  Built-in queue system that informs users of their position and prevents multiple users from editing the same form simultaneously.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-12 w-12 bg-purple-50 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Secure Validation</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  Custom client-side validation logic with premium UI feedback, backed by forceTLS Pusher encryption.
                </p>
              </div>
            </div>

            {/* Tech Stack & Folder Structure */}
            <div className="mt-16 grid lg:grid-cols-2 gap-12">
              {/* Technical Stack */}
              <div className="space-y-6">
                <h4 className="text-xl font-black uppercase tracking-widest text-gray-400 text-[10px]">Technical Stack</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="font-bold">Next.js 15 (App Router)</span>
                    <span className="text-xs font-bold text-gray-400">Framework</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="font-bold">React 19</span>
                    <span className="text-xs font-bold text-gray-400">UI Library</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="font-bold">Pusher Channels</span>
                    <span className="text-xs font-bold text-gray-400">Real-time Engine</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                    <span className="font-bold">Tailwind CSS 4.0</span>
                    <span className="text-xs font-bold text-gray-400">Styling</span>
                  </div>
                </div>
              </div>

              {/* Folder Structure */}
              <div className="space-y-6">
                <h4 className="text-xl font-black uppercase tracking-widest text-gray-400 text-[10px]">Core Folder Structure</h4>
                <div className="bg-[#1a1a2e] p-6 rounded-3xl font-mono text-sm text-blue-300 overflow-x-auto shadow-2xl">
                  <pre>{`app/
├── admin/         # Admin dashboard route
├── api/
│   ├── pusher/    # Presence channel auth
│   ├── register/  # Final form submission
│   └── track/     # Live keystroke tracking
└── register/      # Form & Success pages
components/
├── AdminDashboard.tsx
└── RegistrationForm.tsx
lib/
└── pusher.ts      # Pusher configuration
types/
└── user.ts        # Data interfaces`}</pre>
                </div>
              </div>
            </div>

            {/* How to Test */}
            <div className="mt-16 bg-blue-600 rounded-4xl p-8 md:p-12 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-black mb-6">How to Demo the System</h3>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <div className="text-3xl font-black opacity-30">01</div>
                    <p className="font-bold">Open the Admin Dashboard in one tab.</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-black opacity-30">02</div>
                    <p className="font-bold">Open the Registration Form in another tab (or side-by-side).</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-black opacity-30">03</div>
                    <p className="font-bold">Type into any field and watch it update live on the Admin panel.</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
