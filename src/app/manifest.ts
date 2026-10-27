import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Temporal",
    short_name: "Temporal",
    description: "Peer-to-peer loans with a fixed rate and a fixed term, secured by tokenized stocks on Robinhood Chain.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f5f2",
    theme_color: "#8b2f6b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
