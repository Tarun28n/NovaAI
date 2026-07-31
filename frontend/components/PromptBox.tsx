"use client";

import { useState } from "react";

export default function PromptBox() {
  const [prompt, setPrompt] = useState("");
  const [type, setType] = useState("image");

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-8 shadow-xl">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">AI Prompt</h2>

        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="rounded-lg border border-white/10 bg-[#0B1120] px-4 py-2 outline-none"
        >
          <option value="image">🖼 AI Image</option>
          <option value="video">🎬 AI Video</option>
        </select>
      </div>

      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe what you want to generate..."
        className="min-h-[220px] w-full rounded-2xl border border-white/10 bg-[#0B1120] p-5 text-white outline-none focus:border-cyan-400"
      />

      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm text-gray-400">
          {prompt.length} / 2000 characters
        </span>

        <button className="rounded-xl bg-cyan-500 px-8 py-3 font-semibold transition hover:bg-cyan-400">
          Generate
        </button>
      </div>
    </div>
  );
}