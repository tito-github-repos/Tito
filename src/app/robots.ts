import type { MetadataRoute } from "next";

// Change this if the live domain is different (e.g. https://www.tito.org.in)
const SITE_URL = "https://tito.org.in";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}