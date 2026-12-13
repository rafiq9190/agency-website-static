import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Web app manifest: name and icons used when the site is added to a phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.fullName,
    short_name: site.name,
    description: site.seo.description,
    start_url: "/",
    display: "standalone",
    // Same values as --color-brand-900 and --color-cream in app/globals.css.
    theme_color: "#0b4650",
    background_color: "#f7f4ec",
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
