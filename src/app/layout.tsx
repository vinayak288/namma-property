import type { Metadata } from "next";
import Providers from "@/components/Providers";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.nammaproperty.in";
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Namma Property | Hubli & Dharwad Real Estate Marketplace",
    template: "%s | Namma Property",
  },
  description:
    "Find Your Space. Find Your Home. Discover verified rental homes, 1BHK/2BHK flats, PGs, hostels, and commercial spaces in Hubli and Dharwad, Karnataka. Direct owner contacts with zero brokerage.",
  keywords: [
    "Hubli real estate",
    "Dharwad rental",
    "Houses for rent in Hubli",
    "PG in Hubli",
    "PG in Dharwad",
    "Boys hostel in Hubli",
    "Girls hostel in Hubli",
    "Flats for rent in Hubli",
    "Houses for lease in Hubli",
    "Commercial properties in Hubli",
    "Vidyanagar Hubli rent",
    "Malmaddi Dharwad PG",
    "Namma Property",
  ],
  authors: [{ name: "Vinayak S Naregal", url: "https://www.nammaproperty.in" }],
  creator: "Vinayak S Naregal",
  publisher: "Namma Property Hubli-Dharwad",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Namma Property - Hubli & Dharwad Real Estate Marketplace",
    description:
      "Find verified rental houses, PGs, hostels, and commercial properties in Hubli and Dharwad with zero brokerage.",
    url: siteUrl,
    siteName: "Namma Property",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Namma Property - Hubli & Dharwad Real Estate Marketplace",
    description: "Verified rental houses, PGs, hostels, and commercial properties in Hubli-Dharwad.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: googleVerification || undefined,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Namma Property",
  description:
    "Find Your Space. Find Your Home. Premier real estate and rental marketplace for Hubli and Dharwad, Karnataka.",
  url: siteUrl,
  logo: `${siteUrl}/favicon.ico`,
  telephone: "+91-7676663029",
  email: "vinayaknaregal7777@gmail.com",
  founder: {
    "@type": "Person",
    name: "Vinayak S Naregal",
    telephone: "+91-7676663029",
    email: "vinayaknaregal7777@gmail.com",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Vidyanagar Main Road",
    addressLocality: "Hubli",
    addressRegion: "Karnataka",
    postalCode: "580021",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 15.3647,
    longitude: 75.124,
  },
  areaServed: [
    {
      "@type": "City",
      name: "Hubli",
    },
    {
      "@type": "City",
      name: "Dharwad",
    },
  ],
  priceRange: "₹₹",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "21:00",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="icon" href="/favicon.ico" />
        {googleVerification && (
          <meta name="google-site-verification" content={googleVerification} />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-brand-offwhite text-brand-charcoal antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}