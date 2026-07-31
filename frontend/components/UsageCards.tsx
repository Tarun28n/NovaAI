"use client";

const cards = [
  {
    title: "AI Images",
    value: "1,245",
    color: "text-cyan-400",
    icon: "🖼️",
  },
  {
    title: "AI Videos",
    value: "328",
    color: "text-violet-400",
    icon: "🎬",
  },
  {
    title: "Credits Left",
    value: "820",
    color: "text-emerald-400",
    icon: "⚡",
  },
  {
    title: "Storage",
    value: "8.2 GB",
    color: "text-orange-400",
    icon: "💾",
  },
];

export default function UsageCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-3xl border border-white/10 bg-[#111827] p-6 transition hover:border-cyan-400"
        >
          <div className="mb-5 text-5xl">
            {card.icon}
          </div>

          <h2 className={`text-4xl font-black ${card.color}`}>
            {card.value}
          </h2>

          <p className="mt-2 text-gray-400">
            {card.title}
          </p>
        </div>
      ))}
    </div>
  );
}