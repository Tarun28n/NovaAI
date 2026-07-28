"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Alex Johnson",
    role: "Content Creator",
    text: "Nova AI has completely changed my workflow. I can create videos in minutes instead of hours.",
  },
  {
    name: "Sophia Lee",
    role: "Digital Artist",
    text: "The AI image generation quality is incredible. The interface is clean and super fast.",
  },
  {
    name: "Michael Chen",
    role: "Marketing Agency",
    text: "Our team uses Nova AI daily. It saves us a huge amount of production time.",
  },
];

export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <h2 className="mb-14 text-center text-5xl font-bold">
        Loved by Creators
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {testimonials.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <p className="text-gray-300 leading-7">
              "{item.text}"
            </p>

            <div className="mt-8">
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-gray-400">{item.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}