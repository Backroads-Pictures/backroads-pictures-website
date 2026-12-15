import type { MetadataRoute } from "next";

/* /manifest.webmanifest — name, icon and colours when someone adds the site to
   their phone's home screen. minimal-ui keeps back and reload buttons. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Backroads Pictures",
    short_name: "Backroads",
    description:
      "An Emmy-nominated and Webby Award-winning creative studio bringing the craft of independent cinema to global brands, entertainment platforms and mission-driven organizations.",
    start_url: "/",
    scope: "/",
    display: "minimal-ui",
    background_color: "#ede5d5",
    theme_color: "#ede5d5",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
