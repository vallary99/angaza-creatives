import type { MetadataRoute } from "next";
import { hasWork, projects } from "@/content/projects";
import { categoryPath } from "@/content/service-pages";
import { serviceCategories } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", ...serviceCategories.map((c) => categoryPath(c.id)), ...(hasWork ? ["/work"] : []), "/quote", "/contact", "/privacy", "/terms"];
  return [...pages, ...projects.filter((p) => !p.sample).map((p) => `/work/${p.slug}`)].map((p) => ({ url: `${site.url}${p}` }));
}
