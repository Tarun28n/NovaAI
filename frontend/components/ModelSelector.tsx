"use client";

import { useState } from "react";

const models = [
  "GPT Image",
  "FLUX Pro",
  "SDXL",
  "Imagen 4",
  "Runway Gen-4",
];

export default function ModelSelector() {
  const [selected, setSelected] = useState("GPT Image");

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-6">
      <h2 className="mb-6 text-2xl font-bold">
        AI Model
      </h2>

      <div className="grid gap-4">
        {models.map((model) => (
          <button
            key={model}
            onClick={() => setSelected(model)}
            className={`rounded-xl border px-5 py-4 text-left transition ${
              selected === model
                ? "border-cyan-400 bg-cyan-500/20"
                : "border-white/10 hover:border-cyan-400"
            }`}
          >
            {model}
          </button>
        ))}
      </div>
    </div>
  );
}