"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "1M+",
    title: "AI Videos Generated",
    color: "text-cyan-400",
  },
  {
    number: "250K+",
    title: "Registered Users",
    color: "text-violet-400",
  },
  {
    number: "99.9%",
    title: "Uptime",
    color: "text-emerald-400",
  },
  {
    number: "150+",
    title: "Countries",
    color: "text-orange-400",
  },
];

export default function Stats() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-20">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        {stats.map((item) => (
          <motion.div
            key={item.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h2 className={`text-4xl font-black ${item.color}`}>
              {item.number}
            </h2>

            <p className="mt-3 text-gray-400">
              {item.title}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}