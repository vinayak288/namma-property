import type { Metadata } from "next";
import SeoLandingPage, { SeoLandingConfig } from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Properties for Lease in Dharwad | Houses, Commercial Shops & Offices",
  description:
    "Find commercial properties and residential houses for long-term lease in Dharwad. Explore retail shops, educational spaces, and family homes in Saptapur, Jubilee Circle, Malmaddi, and Belur Industrial Area.",
  keywords:
    "properties for lease in Dharwad, houses for lease in Dharwad, commercial property Dharwad, shop for lease Jubilee Circle Dharwad, Belur industrial lease",
  alternates: {
    canonical: "/lease-properties-in-dharwad",
  },
  openGraph: {
    title: "Lease Properties in Dharwad | Namma Property",
    description: "Browse long-term residential and commercial leases across Dharwad with verified owners.",
    url: "https://www.nammaproperty.in/lease-properties-in-dharwad",
    siteName: "Namma Property",
  },
};

const config: SeoLandingConfig = {
  title: "Lease Properties in Dharwad",
  metaH1: "Houses & Commercial Properties for Lease in Dharwad",
  subtitle:
    "Secure long-term residential leases and commercial office spaces across Dharwad's academic and commercial corridors.",
  city: "Dharwad",
  category: "all_lease",
  localities: [
    "Saptapur",
    "Malmaddi",
    "Jubilee Circle",
    "Gandhi Nagar",
    "Narayanpur",
    "Belur Industrial Area",
    "Kelageri",
  ],
  canonicalUrl: "/lease-properties-in-dharwad",
  averageRentText: "Lease Range: ₹12,000 – ₹85,000/mo (Or Heavy Deposit)",
  introDescription:
    "Dharwad's steady economic expansion driven by IIT Dharwad, the High Court bench, and Belur Industrial Corridor creates strong demand for commercial spaces, training centers, clinics, and long-term residential leases. Prime commercial zones around Jubilee Circle and Saptapur Circle offer high visibility and steady footfall.",
  popularFeatures: [
    "Strategic Locations near Jubilee Circle & Court Complex",
    "Suitable for Institutes, Clinics, Banks & Retail Stores",
    "Direct Owner Terms with Standard Legal Lease Agreements",
  ],
  faqs: [
    {
      question: "Are long-term residential leases available in Dharwad?",
      answer:
        "Yes, several independent homes and villas in Malmaddi and Kalyan Nagar offer 2-to-3 year refundable deposit leases, eliminating monthly rent worries for tenants.",
    },
    {
      question: "Where are the best commercial lease options located in Dharwad?",
      answer:
        "Jubilee Circle, Court Circle, Saptapur, and College Road are the top commercial spots for bank branches, retail outlets, diagnostic labs, and professional offices.",
    },
    {
      question: "Does Namma Property charge commission on lease deals?",
      answer:
        "No. Namma Property is a direct marketplace that facilitates direct contact between property owners and prospective tenants without brokerage fees.",
    },
  ],
};

export default function LeasePropertiesInDharwadPage() {
  return <SeoLandingPage config={config} />;
}