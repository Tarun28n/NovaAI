"use client";

import { useImage } from "../context/ImageContext";

export default function ImagePreview() {
  const { image, loading } = useImage();

  return (
    <div className="rounded-2xl border border-white/10 bg-[#111827] p-8 shadow-xl">
      <h2 className="mb-6 text-3xl font-bold">
        🖼 Image Preview
      </h2>

      <div className="flex h-[450px] items-center justify-center overflow-hidden rounded-2xl border border-dashed border-white/10 bg-[#0B1120]">

        {loading ? (
          <div className="text-center">
            <div className="mx-auto mb-6 h-16 w-16 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>

            <h3 className="text-xl font-semibold">
              Generating Image...
            </h3>

            <p className="mt-3 text-gray-400">
              Please wait while AI creates your masterpiece.
            </p>
          </div>
        ) : image ? (
          <img
            src={image}
            alt="Generated"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="text-center">
            <div className="mb-5 text-8xl">🎨</div>

            <h3 className="text-2xl font-bold">
              No Image Yet
            </h3>

            <p className="mt-3 text-gray-400">
              Enter a prompt and click Generate Image.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}