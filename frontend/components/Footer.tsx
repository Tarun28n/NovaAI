"use client";

import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050816]">
      <div className="mx-auto max-w-7xl px-8 py-16">

        <div className="grid gap-12 md:grid-cols-4">

          <div>
            <h2 className="text-3xl font-black">
              Nova<span className="text-cyan-400">AI</span>
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              Create stunning AI videos, AI images and creative workflows
              from one modern AI platform.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-bold">Product</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="cursor-pointer hover:text-cyan-400">Features</li>
              <li className="cursor-pointer hover:text-cyan-400">Pricing</li>
              <li className="cursor-pointer hover:text-cyan-400">API</li>
              <li className="cursor-pointer hover:text-cyan-400">Updates</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold">Company</h3>
            <ul className="space-y-3 text-gray-400">
              <li className="cursor-pointer hover:text-cyan-400">About</li>
              <li className="cursor-pointer hover:text-cyan-400">Blog</li>
              <li className="cursor-pointer hover:text-cyan-400">Careers</li>
              <li className="cursor-pointer hover:text-cyan-400">Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-bold">Follow Us</h3>

            <div className="flex gap-5 text-2xl">
              <FaGithub className="cursor-pointer transition hover:text-cyan-400" />
              <FaTwitter className="cursor-pointer transition hover:text-cyan-400" />
              <FaLinkedin className="cursor-pointer transition hover:text-cyan-400" />
            </div>
          </div>

        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-gray-500">
          © 2026 NovaAI. All rights reserved.
        </div>

      </div>
    </footer>
  );
}