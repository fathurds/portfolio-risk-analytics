import React from "react";

function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden lg:flex w-64 bg-slate-900 text-white flex-col fixed inset-y-0 left-0">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold">
            Portfolio<span className="text-indigo-400">Risk</span>
          </h1>
          <p className="text-sm text-slate-400 mt-2">Analytics Platform</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <a className="block rounded-xl bg-indigo-600 px-4 py-3 font-medium">
            Dashboard
          </a>
          <a className="block rounded-xl px-4 py-3 hover:bg-slate-800">
            Portfolio
          </a>
          <a className="block rounded-xl px-4 py-3 hover:bg-slate-800">
            Risk Simulation
          </a>
          <a className="block rounded-xl px-4 py-3 hover:bg-slate-800">
            Comparison
          </a>
          <a className="block rounded-xl px-4 py-3 hover:bg-slate-800">
            Settings
          </a>
        </nav>

        <div className="p-5 border-t border-slate-700">
          <div className="rounded-xl bg-slate-800 p-4">
            <p className="text-sm text-slate-400">Version</p>
            <p className="font-semibold mt-1">Stage 1</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 lg:ml-64">
        <header className="bg-white border-b border-slate-200 px-8 py-5 flex justify-end items-center">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
                FR
              </div>

              <div>
                <h3 className="font-semibold">Fathur</h3>
                <p className="text-sm text-slate-500">
                  Senior Frontend Engineer
                </p>
              </div>
            </div>
          </div>
        </header>

        <section className="p-8 space-y-8">{children}</section>
      </main>
    </div>
  );
}

export default DashboardLayout;
