"use client";

import { motion } from "framer-motion";

const images = [
  { title: "Cyberpunk City", color: "from-cyan-500 to-blue-600" },
  { title: "Anime Warrior", color: "from-violet-500 to-fuchsia-600" },
  { title: "Fantasy Castle", color: "from-emerald-500 to-teal-600" },
  { title: "Space Galaxy", color: "from-indigo-500 to-purple-600" },
  { title: "AI Portrait", color: "from-pink-500 to-rose-600" },
  { title: "Neon Car", color: "from-orange-500 to-red-600" },
];

export default function ImageGallery() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <h2 className="mb-12 text-center text-5xl font-bold">
        AI Image Gallery
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {images.map((image, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
          >
            <div
              className={`flex h-64 items-center justify-center bg-gradient-to-br ${image.color}`}
            >
              <span className="text-2xl font-bold text-white">
                {image.title}
              </span>
            </div>

            <div className="p-5">
              <h3 className="text-xl font-semibold">{image.title}</h3>
              <p className="mt-2 text-gray-400">
                AI-generated artwork preview.
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}