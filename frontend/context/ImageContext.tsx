"use client";

import { createContext, useContext, useState } from "react";

type ImageContextType = {
  image: string | null;
  setImage: (url: string | null) => void;

  loading: boolean;
  setLoading: (value: boolean) => void;
};

const ImageContext = createContext<ImageContextType | null>(null);

export function ImageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  return (
    <ImageContext.Provider
      value={{
        image,
        setImage,
        loading,
        setLoading,
      }}
    >
      {children}
    </ImageContext.Provider>
  );
}

export function useImage() {
  const context = useContext(ImageContext);

  if (!context) {
    throw new Error("useImage must be used inside ImageProvider");
  }

  return context;
}