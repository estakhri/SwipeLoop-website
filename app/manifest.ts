import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SwipeLoop",
    short_name: "SwipeLoop",
    description: "Small swipes. Sharper instincts.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5f3eb",
    theme_color: "#e8ff65",
  };
}
