"use client";

export default function DashboardHeader() {
  return (
    <header className="border-b border-white/10 bg-[#111827] px-8 py-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>
          <h2 className="text-3xl font-bold">
            AI Workspace
          </h2>

          <p className="mt-1 text-gray-400">
            Welcome back! Ready to create something amazing?
          </p>
        </div>

        <div className="flex items-center gap-4">

          <input
            type="text"
            placeholder="Search projects..."
            className="w-72 rounded-xl border border-white/10 bg-[#0B1120] px-5 py-3 outline-none focus:border-cyan-400"
          />

          <button className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-400">
            + New
          </button>

          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 font-bold">
            T
          </div>

        </div>

      </div>
    </header>
  );
}