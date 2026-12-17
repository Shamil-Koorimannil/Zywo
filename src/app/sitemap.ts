import type { MetadataRoute } from "next";
import { packages } from "@/data/services";
import { teamProfiles } from "@/data/team";
import { projects } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/approach", "/about", "/careers", "/contact",
    ...projects.map((p) => `/work/${p.slug}`), ...packages.map((p) => `/services/${p.slug}`), ...teamProfiles.map((m) => `/${m.slug}`)];
  return pages.map((path) => ({ url: `https://zywo.in${path}` }));
}
