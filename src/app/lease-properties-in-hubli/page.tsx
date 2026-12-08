import type { Metadata } from "next";
import SeoLandingPage, { SeoLandingConfig } from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Properties for Lease in Hubli | Houses, Commercial Shops & Offices",
  description:
    "Find long-term residential houses, commercial shops, showrooms, and warehouse properties for lease in Hubli. Zero brokerage, verified deeds, prime commercial belts on Gokul Road, Vidyanagar, and Koppikar Road.",
  keywords:
    "houses for lease in Hubli, commercial properties in Hubli, shops for lease Hubli, commercial office Vidyanagar Hubli, warehouse Gokul Road Hubli",
  alternates: {
    canonical: "/lease-properties-in-hubli",
  },
  openGraph: {
    title: "Lease Properties in Hubli | Residential & Commercial",
    description: "Verified long-term lease properties in Hubli for families, retail businesses, and offices.",
    url: "https://www.nammaproperty.in/lease-properties-in-hubli",
    siteName: "Namma Property",
  },
};

const config: SeoLandingConfig = {
  title: "Lease Properties in Hubli",
  metaH1: "Houses & Commercial Properties for Lease in Hubli",
  subtitle:
    "Long-term residential leases and high-footfall commercial spaces in Hubli's bustling trade corridors.",
  city: "Hubli",
  category: "all_lease",
  localities: [
    "Gokul Road",
    "Vidyanagar",
    "Keshwapur",
    "Deshpande Nagar",
    "Koppikar Road",
    "Navanagar",
    "Tarihal Industrial Area",
  ],
  canonicalUrl: "/lease-properties-in-hubli",
  averageRentText: "Commercial & Long-term Lease: ₹15,000 – ₹1,50,000/mo",
  introDescription:
    "Hubli is the primary commercial engine of North Karnataka. Businesses looking for prime showrooms, corporate branches, IT setups, and industrial warehouses will find excellent properties along Gokul Road, PB Road, Vidyanagar Main Road, and Tarihal. In addition, residential long-term leases (₹3 Lakhs to ₹15 Lakhs deposit with zero monthly rent) are popular among local families.",
  popularFeatures: [
    "Prime High-Footfall Commercial Hubs",
    "3-Phase Industrial Power & Adequate Parking",
    "Direct Owner Lease Negotiations without Intermediaries",
  ],
  faqs: [
    {
      question: "How does a residential heavy-deposit lease work in Hubli?",
      answer:
        "In Hubli, a residential lease usually involves paying a one-time refundable deposit (e.g., ₹5 to ₹12 Lakhs for a 2BHK/3BHK) for a fixed tenure of 2 to 3 years with zero or minimal monthly rent. The full deposit is returned upon lease completion.",
    },
    {
      question: "Which are the best commercial areas to open a shop or showroom in Hubli?",
      answer:
        "Top retail and office locations include Vidyanagar Main Road, Koppikar Road, Durgadbail, Keshwapur, and Gokul Road near the new industrial and logistics hubs.",
    },
    {
      question: "Can I find office spaces suitable for IT and professional firms in Hubli?",
      answer:
        "Yes, our commercial listings feature modern office spaces with elevator access, reserved parking, and power backup along Vidyanagar and Gokul Road.",
    },
  ],
};

export default function LeasePropertiesInHubliPage() {
  return <SeoLandingPage config={config} />;
}