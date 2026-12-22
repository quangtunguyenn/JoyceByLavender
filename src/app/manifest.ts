import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Joyce by Lavender",
    short_name: "Joyce",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#5e3410",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
