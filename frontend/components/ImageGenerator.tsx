"use client";

import { useState } from "react";
import { useImage } from "../context/ImageContext";

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");

  const { setImage, setLoading, loading } = useImage();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt.");
      return;
    }

    setLoading(true);

    // Demo delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Dummy image (later OpenAI API se replace karenge)
    setImage("https://picsum.photos/1024/1024?random=1");

    setLoading(false);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111827] p-8 shadow-xl">
      <h2 className="mb-6 text-3xl font-bold">
        🖼 AI Image Generator
      </h2>

      {/* Prompt */}
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Describe the image you want to generate..."
        className="h-40 w-full rounded-xl border border-white/10 bg-[#0B1120] p-4 text-white outline-none focus:border-cyan-400"
      />

      {/* Options */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <select className="rounded-xl border border-white/10 bg-[#0B1120] p-4 text-white outline-none">
          <option>GPT Image</option>
          <option>FLUX</option>
          <option>Stable Diffusion XL</option>
        </select>

        <select className="rounded-xl border border-white/10 bg-[#0B1120] p-4 text-white outline-none">
          <option>1024 × 1024</option>
          <option>1024 × 1536</option>
          <option>1536 × 1024</option>
        </select>

        <select className="rounded-xl border border-white/10 bg-[#0B1120] p-4 text-white outline-none">
          <option>1 Image</option>
          <option>2 Images</option>
          <option>4 Images</option>
        </select>
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="mt-8 w-full rounded-xl bg-cyan-500 py-4 text-lg font-bold transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "⏳ Generating..." : "✨ Generate Image"}
      </button>
    </div>
  );
}