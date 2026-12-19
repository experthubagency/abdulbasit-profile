import type { MetadataRoute } from "next";
import { site } from "@/data/portfolio";

const routes = ["", "/work", "/services", "/about", "/insights", "/contact", "/executive-cv"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date(),
  }));
}
