"use client";

import { motion } from "framer-motion";

export default function VideoShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B1120] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <h2 className="text-2xl font-bold">AI Video Generator</h2>

          <span className="rounded-full bg-emerald-500/20 px-4 py-1 text-sm text-emerald-400">
            ● Rendering
          </span>
        </div>

        <div className="grid gap-8 p-8 md:grid-cols-2">
          <div className="rounded-2xl bg-[#111827] p-6">
            <h3 className="mb-4 text-cyan-400 font-semibold">
              Prompt
            </h3>

            <div className="rounded-xl bg-black/30 p-4 text-gray-300 leading-7">
              Create a cinematic anime battle with dramatic lighting,
              volumetric fog, slow motion, ultra realistic camera movement,
              4K quality and dynamic action.
            </div>

            <button className="mt-6 rounded-xl bg-cyan-500 px-6 py-3 font-semibold transition hover:bg-cyan-400">
              Generate Video
            </button>
          </div>

          <div className="flex min-h-[300px] items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20">
            <div className="text-center">
              <div className="mb-4 text-6xl">🎬</div>
              <p className="text-gray-300">
                AI Video Preview
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}