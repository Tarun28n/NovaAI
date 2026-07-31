"use client";

export default function PreviewPanel() {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6 shadow-xl">
      <h2 className="mb-6 text-2xl font-bold">
        Live Preview
      </h2>

      <div className="flex h-[420px] items-center justify-center rounded-2xl border border-dashed border-cyan-500/30 bg-[#0B1120]">
        <div className="text-center">
          <div className="text-7xl">🎨</div>

          <h3 className="mt-5 text-2xl font-bold">
            AI Preview
          </h3>

          <p className="mt-2 text-gray-400">
            Your generated image or video will appear here.
          </p>
        </div>
      </div>

      <button className="mt-6 w-full rounded-xl bg-cyan-500 py-3 font-semibold transition hover:bg-cyan-400">
        Download Result
      </button>
    </div>
  );
}