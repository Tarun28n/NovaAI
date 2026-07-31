export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#050816] text-white">
      <div className="mx-auto max-w-7xl px-8 py-16">

        <h1 className="text-5xl font-bold">
          Dashboard
        </h1>

        <p className="mt-3 text-gray-400">
          Welcome to NovaAI Workspace
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold">
              AI Images
            </h2>

            <p className="mt-2 text-gray-400">
              Generate stunning AI images.
            </p>

            <button className="mt-6 rounded-xl bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-400">
              Open
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold">
              AI Videos
            </h2>

            <p className="mt-2 text-gray-400">
              Create cinematic AI videos.
            </p>

            <button className="mt-6 rounded-xl bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-400">
              Open
            </button>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-2xl font-bold">
              History
            </h2>

            <p className="mt-2 text-gray-400">
              View all generated content.
            </p>

            <button className="mt-6 rounded-xl bg-cyan-500 px-6 py-3 font-semibold hover:bg-cyan-400">
              Open
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}