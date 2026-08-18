import { MetadataRoute } from "next";
import { DESTINATIONS } from "@/lib/data/destinations";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vikrameduconsultants.com";

  const staticRoutes = [
    "",
    "/process",
    "/destinations",
    "/success-stories",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const destinationRoutes = DESTINATIONS.map((dest) => ({
    url: `${baseUrl}/destinations/${dest.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...destinationRoutes];
}
