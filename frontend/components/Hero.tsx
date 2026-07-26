import Button from "./Button";

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col items-center px-8 pt-24 text-center">
      <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
        🚀 Next Generation AI Platform
      </span>

      <h1 className="mt-8 text-6xl font-extrabold leading-tight">
        Build Amazing
        <br />
        <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
          AI Videos & Images
        </span>
      </h1>

      <p className="mt-6 max-w-2xl text-lg text-gray-400">
        Generate stunning AI videos, cinematic camera movements, AI images,
        and enhance prompts — all from one powerful platform.
      </p>

      <div className="mt-10 flex gap-4">
        <Button text="Start Creating" />
        <Button text="Watch Demo" primary={false} />
      </div>
    </section>
  );
}