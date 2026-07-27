"use client";
import { motion } from "framer-motion";
import Button from "./Button";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mx-auto flex max-w-7xl flex-col items-center px-8 pt-24 text-center"
    >
      <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
        🚀 Next Generation AI Platform
      </span>

      <h1 className="mt-8 text-6xl font-extrabold leading-tight">
        Build Amazing
        <br />
        <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
          AI Videos & Images
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-400">
        Generate stunning AI videos, cinematic camera movements, AI images,
        and enhance prompts — all from one powerful platform.
      </p>

      <div className="mt-10 flex gap-4">
        <Button text="Start Creating" />
        <Button text="Watch Demo" primary={false} />
      </div>

      <div className="mt-20 w-full max-w-5xl rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-4xl font-bold text-cyan-400">50K+</h2>
            <p className="mt-2 text-gray-400">AI Videos Generated</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-violet-400">20K+</h2>
            <p className="mt-2 text-gray-400">Active Creators</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-emerald-400">99.9%</h2>
            <p className="mt-2 text-gray-400">Server Uptime</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}