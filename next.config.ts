import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // O otimizador de imagens da Vercel responde 402 no plano Hobby.
    // As imagens em /public já estão otimizadas (WebP/JPG leves).
    unoptimized: true,
  },
};

export default nextConfig;
