import type { MetadataRoute } from "next";

// Change this if the live domain is different (e.g. https://www.tito.org.in)
const SITE_URL = "https://tito.org.in";

const ROUTES = [
  "/",
  "/ourProducts",
  "/ourCompany",
  "/ourProjects",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
  }));
}