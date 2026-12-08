import { MetadataRoute } from "next";
import { HUBLI_DHARWAD_LOCATIONS } from "@/lib/locations-data";
import { INITIAL_PROPERTIES } from "@/lib/mock-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.nammaproperty.in";

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/properties`,
      lastModified: new Date(),
      changeFrequency: "hourly",
      priority: 0.9,
    },
    // Target SEO Keyword Landing Pages
    {
      url: `${baseUrl}/rent-in-hubli`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/rent-in-dharwad`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pg-in-hubli`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pg-in-dharwad`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/hostels-in-hubli`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/hostels-in-dharwad`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/lease-properties-in-hubli`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/lease-properties-in-dharwad`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  // Dynamic Locality routes across Hubli & Dharwad
  const locationRoutes: MetadataRoute.Sitemap = HUBLI_DHARWAD_LOCATIONS.map((loc) => ({
    url: `${baseUrl}/properties?city=${loc.city}&locality=${encodeURIComponent(loc.name)}`,
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.85,
  }));

  // Dynamic Property routes: ONLY approved properties are indexed
  const propertyRoutes: MetadataRoute.Sitemap = INITIAL_PROPERTIES.filter(
    (prop) => prop.status === "approved"
  ).map((prop) => ({
    url: `${baseUrl}/properties/${prop.id}`,
    lastModified: new Date(prop.updated_at || Date.now()),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...locationRoutes, ...propertyRoutes];
}