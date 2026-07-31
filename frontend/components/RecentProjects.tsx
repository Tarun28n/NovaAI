"use client";

const projects = [
  {
    title: "Cyberpunk City",
    type: "AI Image",
    status: "Completed",
  },
  {
    title: "Anime Fight",
    type: "AI Video",
    status: "Rendering",
  },
  {
    title: "Fantasy Castle",
    type: "AI Image",
    status: "Completed",
  },
  {
    title: "Space Cinematic",
    type: "AI Video",
    status: "Completed",
  },
];

export default function RecentProjects() {
  return (
    <div className="mt-10 rounded-3xl border border-white/10 bg-[#111827] p-8">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold">
          Recent Projects
        </h2>

        <button className="rounded-lg bg-cyan-500 px-5 py-2 font-semibold hover:bg-cyan-400">
          View All
        </button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {projects.map((project) => (
          <div
            key={project.title}
            className="rounded-2xl border border-white/10 bg-[#0B1120] p-6 transition hover:border-cyan-400"
          >
            <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-5xl">
              🎨
            </div>

            <h3 className="text-xl font-bold">
              {project.title}
            </h3>

            <p className="mt-2 text-gray-400">
              {project.type}
            </p>

            <span className="mt-4 inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-400">
              {project.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}