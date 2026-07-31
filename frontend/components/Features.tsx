"use client";

import { motion } from "framer-motion";
import { Sparkles, Image, Video, Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: <Sparkles className="h-8 w-8 text-cyan-400" />,
    title: "AI Prompt Engine",
    desc: "Generate perfect prompts with intelligent AI assistance.",
  },
  {
    icon: <Image className="h-8 w-8 text-violet-400" />,
    title: "AI Images",
    desc: "Create stunning high-resolution AI-generated artwork.",
  },
  {
    icon: <Video className="h-8 w-8 text-pink-400" />,
    title: "AI Videos",
    desc: "Generate cinematic videos from simple text prompts.",
  },
  {
    icon: <Shield className="h-8 w-8 text-emerald-400" />,
    title: "Secure Cloud",
    desc: "All projects are safely stored in encrypted cloud storage.",
  },
  {
    icon: <Zap className="h-8 w-8 text-yellow-400" />,
    title: "Lightning Fast",
    desc: "Powered by next-generation AI GPUs for faster rendering.",
  },
  {
    icon: <Globe className="h-8 w-8 text-blue-400" />,
    title: "Global Access",
    desc: "Access your AI workspace from anywhere in the world.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <h2 className="mb-16 text-center text-5xl font-bold">
        Powerful Features
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:-translate-y-2 hover:border-cyan-400"
          >
            <div className="mb-6">{feature.icon}</div>

            <h3 className="mb-3 text-2xl font-bold">
              {feature.title}
            </h3>

            <p className="leading-7 text-gray-400">
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}