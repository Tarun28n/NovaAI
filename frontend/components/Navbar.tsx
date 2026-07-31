"use client";

import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Button from "./Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="/" className="text-3xl font-black tracking-tight">
          Nova<span className="text-cyan-400">AI</span>
        </a>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 md:flex">

          <a href="#features" className="transition hover:text-cyan-400">
            Features
          </a>

          <a href="#pricing" className="transition hover:text-cyan-400">
            Pricing
          </a>

          <a href="#testimonials" className="transition hover:text-cyan-400">
            Reviews
          </a>

          <a href="/dashboard" className="transition hover:text-cyan-400">
            Dashboard
          </a>

          <Button text="Get Started" />

        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
        >
          {open ? <FaTimes size={28} /> : <FaBars size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-white/10 bg-[#050816] md:hidden">
          <div className="flex flex-col gap-6 px-6 py-6">

            <a
              href="#features"
              onClick={() => setOpen(false)}
            >
              Features
            </a>

            <a
              href="#pricing"
              onClick={() => setOpen(false)}
            >
              Pricing
            </a>

            <a
              href="#testimonials"
              onClick={() => setOpen(false)}
            >
              Reviews
            </a>

            <a
              href="/dashboard"
              onClick={() => setOpen(false)}
            >
              Dashboard
            </a>

            <Button text="Get Started" />

          </div>
        </div>
      )}
    </header>
  );
}