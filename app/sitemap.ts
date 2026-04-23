import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.thataspect.com";

  const routes = [
    "",
    "/about",
    "/portfolio",
    "/services",
    "/subsidiaries",
    "/contact",
  ];

  const now = new Date();
  return routes.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}

