import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "fenna.tech",
    short_name: "fenna",
    description:
      "Thoughtful software for people who care for people. Built with calm design and practical purpose.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4F1EA",
    theme_color: "#1F3D2B",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
