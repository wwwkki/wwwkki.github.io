import type { MetadataRoute } from "next";
import { portfolios, projects } from "@/data/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "about/", "contact/", ...portfolios.map(t => "for/" + t.slug + "/"), ...projects.map(p => "projects/" + p.slug + "/")];
  return routes.map(path => ({url: "https://wwwkki.github.io/" + path}));
}
