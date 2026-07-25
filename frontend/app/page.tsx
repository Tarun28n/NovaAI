export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Animated gradient background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute -left-1/4 top-0 h-[600px] w-[600px] animate-pulse rounded-full bg-blue-500/15 blur-[120px]" />
        <div
          className="absolute -right-1/4 top-1/4 h-[500px] w-[500px] rounded-full bg-white/5 blur-[120px]"
          style={{ animation: "float 8s ease-in-out infinite" }}
        />
        <div
          className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-slate-500/10 blur-[100px]"
          style={{ animation: "float 10s ease-in-out infinite reverse" }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(120,80,255,0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40" />
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-white/5 bg-white/[0.03] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#" className="group flex items-center gap-2.5">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30 transition-transform duration-300 group-hover:scale-105">
              <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 blur-md opacity-50" />
            </div>
            <span className="text-lg font-semibold tracking-tight">
              Nova <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">AI</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {["Home", "Pricing", "Features"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#login"
              className="hidden rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-zinc-300 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 hover:text-white sm:inline-flex"
            >
              Login
            </a>
            <button className="rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2 text-sm font-medium shadow-lg shadow-violet-500/25 transition-all duration-300 hover:shadow-violet-500/40 hover:brightness-110">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pt-20 pb-32 lg:px-8 lg:pt-28">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300 backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
          </span>
          Powered by next-gen AI models
        </div>

        {/* Title */}
        <h1 className="max-w-5xl text-center text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          Create AI Videos &amp; Images{" "}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
              in Seconds
            </span>
            <span className="absolute -inset-x-2 -inset-y-1 -z-10 rounded-lg bg-gradient-to-r from-violet-600/20 to-fuchsia-600/20 blur-xl" />
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-2xl text-center text-lg text-zinc-400 sm:text-xl">
          Generate cinematic AI videos and stunning AI images using one prompt.
        </p>

        {/* Prompt box */}
        <div className="relative mt-12 w-full max-w-3xl">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600/50 via-fuchsia-600/50 to-cyan-500/50 opacity-60 blur-lg transition-opacity duration-500 hover:opacity-80" />
          <div className="relative rounded-3xl border border-white/10 bg-white/[0.05] p-1 backdrop-blur-2xl">
            <div className="rounded-[22px] bg-[#0a0618]/80 p-6">
              <textarea
                placeholder="Describe the video or image you want to create... e.g. A cinematic drone shot over neon-lit Tokyo at night, rain reflections on the streets"
                rows={5}
                className="w-full resize-none bg-transparent text-base leading-relaxed text-white placeholder:text-zinc-500 outline-none sm:text-lg"
              />
              <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                  AI-enhanced prompt suggestions
                </div>
                <span className="text-xs text-zinc-600">0 / 500</span>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex w-full max-w-3xl flex-col gap-4 sm:flex-row">
          <button className="group relative flex flex-1 items-center justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-8 py-4 text-base font-semibold shadow-xl shadow-violet-500/30 transition-all duration-300 hover:shadow-violet-500/50 hover:brightness-110 sm:text-lg">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-fuchsia-400 opacity-0 transition-opacity duration-300 group-hover:opacity-20" />
            <svg className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Generate Video
          </button>

          <button className="group relative flex flex-1 items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.05] px-8 py-4 text-base font-semibold backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/30 hover:bg-white/[0.08] hover:shadow-lg hover:shadow-cyan-500/10 sm:text-lg">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-violet-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <svg className="h-5 w-5 text-cyan-400 transition-transform duration-300 group-hover:scale-110" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Generate Image
          </button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid w-full max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { value: "2M+", label: "Creations" },
            { value: "50K+", label: "Creators" },
            { value: "4K", label: "Resolution" },
            { value: "<10s", label: "Generation" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="group rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-5 text-center backdrop-blur-sm transition-all duration-300 hover:border-white/10 hover:bg-white/[0.06]"
            >
              <div className="text-2xl font-bold bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Feature cards preview */}
        <div id="features" className="mt-24 grid w-full gap-6 sm:grid-cols-3">
          {[
            {
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              ),
              title: "Cinematic Video",
              desc: "Hollywood-grade AI video generation with smooth motion and stunning detail.",
              glow: "from-violet-500/20",
            },
            {
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              ),
              title: "Stunning Images",
              desc: "Photorealistic and artistic images in any style, from portraits to landscapes.",
              glow: "from-fuchsia-500/20",
            },
            {
              icon: (
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              ),
              title: "Lightning Fast",
              desc: "One prompt, instant results. No complex settings or long wait times.",
              glow: "from-cyan-500/20",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03] p-6 backdrop-blur-sm transition-all duration-500 hover:border-white/10 hover:bg-white/[0.06]"
            >
              <div className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${feature.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="relative mb-4 inline-flex rounded-xl border border-white/10 bg-white/5 p-3 transition-colors duration-300 group-hover:border-violet-500/30">
                <svg className="h-6 w-6 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  {feature.icon}
                </svg>
              </div>
              <h3 className="relative text-lg font-semibold">{feature.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-zinc-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer glow line */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent" />

      <style
        dangerouslySetInnerHTML={{
          __html: `
            @keyframes float {
              0%, 100% { transform: translateY(0) translateX(0); }
              50% { transform: translateY(-30px) translateX(20px); }
            }
          `,
        }}
      />
    </div>
  );
}
