import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.nammaproperty.in";

  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/properties",
          "/properties/*",
          "/rent-in-hubli",
          "/rent-in-dharwad",
          "/pg-in-hubli",
          "/pg-in-dharwad",
          "/hostels-in-hubli",
          "/hostels-in-dharwad",
          "/lease-properties-in-hubli",
          "/lease-properties-in-dharwad",
          "/pricing",
          "/compare",
        ],
        disallow: [
          "/admin",
          "/admin/*",
          "/dashboard",
          "/dashboard/*",
          "/login",
          "/signup",
          "/post-property",
          "/api/*",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}