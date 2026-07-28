"use client";

import { motion } from "framer-motion";

const plans = [
  {
    name: "Free",
    price: "$0",
    features: [
      "50 AI Images / month",
      "10 AI Videos",
      "Community Support",
    ],
  },
  {
    name: "Pro",
    price: "$29",
    popular: true,
    features: [
      "Unlimited AI Images",
      "200 AI Videos",
      "Priority Rendering",
      "Priority Support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    features: [
      "Unlimited Everything",
      "Dedicated GPU",
      "API Access",
      "Team Collaboration",
    ],
  },
];

export default function Pricing() {
  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <h2 className="mb-14 text-center text-5xl font-bold">
        Pricing
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
            className={`rounded-3xl border p-8 backdrop-blur-xl transition hover:-translate-y-2 hover:border-cyan-400 ${
              plan.popular
                ? "border-cyan-400 bg-cyan-500/10"
                : "border-white/10 bg-white/5"
            }`}
          >
            {plan.popular && (
              <div className="mb-4 inline-block rounded-full bg-cyan-500 px-3 py-1 text-xs font-semibold">
                MOST POPULAR
              </div>
            )}

            <h3 className="text-3xl font-bold">{plan.name}</h3>

            <p className="mt-4 text-5xl font-black">{plan.price}</p>

            <ul className="mt-8 space-y-3 text-gray-300">
              {plan.features.map((feature) => (
                <li key={feature}>✓ {feature}</li>
              ))}
            </ul>

            <button className="mt-8 w-full rounded-xl bg-cyan-500 py-3 font-semibold transition hover:bg-cyan-400">
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}