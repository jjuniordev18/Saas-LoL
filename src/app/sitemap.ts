import type { MetadataRoute } from "next";
import { CHAMPIONS } from "@/lib/lol";

const BASE = "https://rift.juniorgomesdev.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, changeFrequency: "weekly", priority: 1 },
    ...CHAMPIONS.map((c) => ({
      url: `${BASE}/campeao/${c.id}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
