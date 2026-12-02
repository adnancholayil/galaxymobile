import type { MetadataRoute } from "next";
import { SHOP_INFO, withBasePath } from "@/data/shopData";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SHOP_INFO.name} — Perumanallur, Tiruppur`,
    short_name: SHOP_INFO.name,
    description:
      "New & secondhand mobile phone sales, express chip-level repair, genuine accessories & exchange in Perumanallur, Tiruppur, Tamil Nadu.",
    start_url: withBasePath("/"),
    display: "standalone",
    background_color: "#080402",
    theme_color: "#ff5a14",
    icons: [
      {
        src: withBasePath("/images/galaxy-logo.png"),
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
