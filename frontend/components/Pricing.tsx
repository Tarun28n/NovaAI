"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Starter",
    price: "$0",
    desc: "Perfect for beginners",
    features: [
      "50 AI Images",
      "10 AI Videos",
      "Basic Support",
      "Community Access",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    popular: true,
    desc: "Most Popular",
    features: [
      "Unlimited Images",
      "200 AI Videos",
      "Fast Rendering",
      "Priority Support",
      "Private Workspace",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For Teams",
    features: [
      "Unlimited Everything",
      "Dedicated GPU",
      "API Access",
      "Team Collaboration",
      "24/7 Support",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="mb-16 text-center text-5xl font-bold">
        Pricing Plans
      </h2>

      <div className="grid gap-8 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`rounded-3xl border p-8 backdrop-blur-xl transition hover:-translate-y-3 ${
              plan.popular
                ? "border-cyan-400 bg-cyan-500/10"
                : "border-white/10 bg-white/5"
            }`}
          >
            {plan.popular && (
              <div className="mb-5 inline-block rounded-full bg-cyan-500 px-4 py-1 text-sm font-semibold">
                MOST POPULAR
              </div>
            )}

            <h3 className="text-3xl font-bold">{plan.name}</h3>

            <p className="mt-2 text-gray-400">{plan.desc}</p>

            <div className="my-8 text-5xl font-black">
              {plan.price}
            </div>

            <ul className="space-y-4 text-gray-300">
              {plan.features.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>

            <button className="mt-10 w-full rounded-xl bg-cyan-500 py-3 font-semibold hover:bg-cyan-400">
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}