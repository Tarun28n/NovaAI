export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">

        <div>
          <h2 className="text-3xl font-black">
            Nova<span className="text-cyan-400">AI</span>
          </h2>

          <p className="mt-2 text-gray-400">
            Create AI Images & Videos in Seconds.
          </p>
        </div>

        <div className="flex gap-8 text-gray-400">
          <a href="#features" className="hover:text-cyan-400">
            Features
          </a>

          <a href="#pricing" className="hover:text-cyan-400">
            Pricing
          </a>

          <a href="#testimonials" className="hover:text-cyan-400">
            Reviews
          </a>
        </div>

      </div>

      <p className="mt-10 text-center text-sm text-gray-500">
        © 2026 NovaAI. All Rights Reserved.
      </p>
    </footer>
  );
}