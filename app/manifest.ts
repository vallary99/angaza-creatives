import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return { name: site.name, short_name: "Angaza", description: site.description, start_url: "/", display: "browser", background_color: "#ffffff", theme_color: "#5a0f1f", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }, { src: "/apple-icon.png", sizes: "180x180", type: "image/png" }] };
}
