import type { NextConfig } from "next";

/** `npm run build:estatico` genera la web lista para GitHub Pages en la carpeta `out`. */
const estatico = process.env.SITIO_ESTATICO === "1";

const nextConfig: NextConfig = {
  ...(estatico && { output: "export", basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined }),
  images: estatico
    ? {
        loader: "custom",
        loaderFile: "./src/config/cargador-fotos.ts",
        // Los mismos anchos que crea scripts/fotos-estaticas.mjs
        deviceSizes: [420, 828, 1440, 1920, 2560],
        imageSizes: [160],
      }
    : {
        formats: ["image/avif", "image/webp"],
        qualities: [75, 85],
        deviceSizes: [420, 640, 828, 1080, 1440, 1920, 2560],
      },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
