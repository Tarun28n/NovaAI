"use client";

import { motion } from "framer-motion";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="mx-auto grid min-h-[85vh] max-w-7xl items-center gap-16 px-8 py-20 lg:grid-cols-2">

      {/* Left Side */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
          🚀 Next Generation AI Platform
        </span>

        <h1 className="mt-8 text-6xl font-black leading-tight lg:text-7xl">
          Create
          <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 bg-clip-text text-transparent">
            AI Videos
          </span>
          in Seconds.
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
          Generate cinematic AI videos, AI images, enhance prompts,
          and build creative workflows from one powerful platform.
        </p>

        <div className="mt-10 flex gap-5">
          <Button text="Start Creating" />
          <Button text="Watch Demo" primary={false} />
        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-xl font-bold">AI Workspace</h3>

            <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-400">
              ● Live
            </span>
          </div>

          <div className="rounded-2xl bg-[#111827] p-5">
            <p className="mb-4 text-cyan-400">
              Prompt
            </p>

            <div className="rounded-xl bg-black/30 p-4 text-gray-300">
              Create a futuristic cyberpunk city with cinematic
              lighting, rain, volumetric fog and ultra realistic
              reflections.
            </div>

            <button className="mt-5 w-full rounded-xl bg-cyan-500 py-3 font-semibold hover:bg-cyan-400 transition">
              Generate
            </button>
          </div>

          <div className="mt-6 rounded-2xl bg-[#0B1120] p-5">

  <div className="mb-4 flex items-center justify-between">
    <span className="text-gray-400">Rendering Progress</span>
    <span className="text-cyan-400">82%</span>
  </div>

  <div className="h-3 overflow-hidden rounded-full bg-gray-700">
    <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"></div>
  </div>

  <div className="mt-8 grid grid-cols-2 gap-4">

    <div className="rounded-xl bg-white/5 p-4">
      <h4 className="text-sm text-gray-400">Resolution</h4>
      <p className="mt-2 text-lg font-bold">4K Ultra HD</p>
    </div>

    <div className="rounded-xl bg-white/5 p-4">
      <h4 className="text-sm text-gray-400">FPS</h4>
      <p className="mt-2 text-lg font-bold">60 FPS</p>
    </div>

    <div className="rounded-xl bg-white/5 p-4">
      <h4 className="text-sm text-gray-400">Style</h4>
      <p className="mt-2 text-lg font-bold">Cinematic</p>
    </div>

    <div className="rounded-xl bg-white/5 p-4">
      <h4 className="text-sm text-gray-400">Engine</h4>
      <p className="mt-2 text-lg font-bold">Nova AI v1</p>
    </div>

  </div>

</div>

        </div>
      </motion.div>

    </section>
  );
}