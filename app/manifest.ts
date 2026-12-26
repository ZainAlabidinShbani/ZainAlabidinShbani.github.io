import type { MetadataRoute } from "next";
import { HERO_NAME } from "@/constants/hero-constants";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/constants/seo-constants";

// Rendered once at build time (static export for GitHub Pages).
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_TITLE,
    short_name: HERO_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#030412",
    theme_color: "#3b5bff",
    icons: [
      { src: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { src: "/images/apple-touch-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
