"use client";

import { motion } from "framer-motion";

export default function VideoShowcase() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">

      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >

        <h2 className="mb-6 text-center text-5xl font-black">
          AI Video Generation
        </h2>

        <p className="mx-auto mb-14 max-w-3xl text-center text-gray-400">
          Generate cinematic AI videos with realistic motion,
          camera movement, physics simulation and ultra realistic rendering.
        </p>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">

          <video
            autoPlay
            muted
            loop
            playsInline
            className="aspect-video w-full object-cover"
          >
            <source src="/demo.mp4" type="video/mp4" />
          </video>

        </div>

      </motion.div>

    </section>
  );
}