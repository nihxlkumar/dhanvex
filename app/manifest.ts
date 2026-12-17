import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_INFO.name,
    short_name: SITE_INFO.shortName,
    description:
      "B2B pharmaceutical trading and supply company in India delivering quality tablets, capsules, injectables, and healthcare products across 8 therapeutic segments.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#061E3C",
    icons: [
      {
        src: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
