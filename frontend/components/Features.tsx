export default function Features() {
  const features = [
    {
      title: "AI Video Generation",
      desc: "Generate cinematic AI videos in seconds.",
    },
    {
      title: "AI Image Creator",
      desc: "Create stunning images from simple prompts.",
    },
    {
      title: "Prompt Enhancer",
      desc: "Improve prompts automatically for better results.",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-8 py-24">
      <h2 className="mb-12 text-center text-5xl font-bold">
        Powerful Features
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {features.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition hover:scale-105"
          >
            <h3 className="mb-4 text-2xl font-bold text-cyan-400">
              {item.title}
            </h3>

            <p className="text-gray-400">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}