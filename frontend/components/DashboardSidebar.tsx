"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  {
    name: "🏠 Dashboard",
    href: "/dashboard",
  },
  {
    name: "🖼 AI Images",
    href: "/dashboard/images",
  },
  {
    name: "🎬 AI Videos",
    href: "/dashboard/videos",
  },
  {
    name: "📂 Projects",
    href: "/dashboard/projects",
  },
  {
    name: "📜 History",
    href: "/dashboard/history",
  },
  {
    name: "⚙ Settings",
    href: "/dashboard/settings",
  },
];

export default function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-72 flex-col border-r border-white/10 bg-[#0B1120]">
      {/* Logo */}
      <div className="border-b border-white/10 p-8">
        <h1 className="text-4xl font-black">
          Nova<span className="text-cyan-400">AI</span>
        </h1>

        <p className="mt-2 text-gray-400">
          AI Creative Suite
        </p>
      </div>

      {/* Menu */}
      <div className="flex-1 space-y-2 p-5">
        {menu.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`block rounded-xl px-5 py-4 transition ${
              pathname === item.href
                ? "bg-cyan-500 text-white"
                : "hover:bg-cyan-500/20"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>

      {/* Upgrade Card */}
      <div className="border-t border-white/10 p-6">
        <div className="rounded-2xl bg-cyan-500/10 p-5">
          <h3 className="font-bold">
            Pro Plan
          </h3>

          <p className="mt-2 text-sm text-gray-400">
            Unlimited AI generations.
          </p>

          <button className="mt-5 w-full rounded-xl bg-cyan-500 py-3 font-semibold hover:bg-cyan-400">
            Upgrade
          </button>
        </div>
      </div>
    </aside>
  );
}