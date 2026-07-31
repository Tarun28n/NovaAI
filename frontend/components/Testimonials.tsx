"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Alex Carter",
    role: "Content Creator",
    review:
      "NovaAI has completely transformed my workflow. The AI image generation is incredibly fast and the quality is amazing.",
  },
  {
    name: "Sarah Wilson",
    role: "Digital Artist",
    review:
      "The video generation feature is mind-blowing. I can create professional videos in minutes instead of hours.",
  },
  {
    name: "Michael Brown",
    role: "Startup Founder",
    review:
      "The best AI platform I've used. Clean interface, lightning-fast rendering, and excellent support.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <h2 className="mb-16 text-center text-5xl font-bold">
        What Our Users Say
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {reviews.map((review, index) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-6 flex text-yellow-400 text-xl">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="leading-7 text-gray-300">
              "{review.review}"
            </p>

            <div className="mt-8">
              <h3 className="text-xl font-bold">{review.name}</h3>
              <p className="text-gray-400">{review.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}