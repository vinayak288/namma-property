import type { Metadata } from "next";
import SeoLandingPage, { SeoLandingConfig } from "@/components/SeoLandingPage";

export const metadata: Metadata = {
  title: "Houses for Rent in Hubli | 1BHK, 2BHK, 3BHK Flats & Independent Homes",
  description:
    "Find verified houses, flats, and apartments for rent in Hubli, Karnataka. Zero brokerage, verified landlord phone numbers, real photographs. Explore Vidyanagar, Keshwapur, Shirur Park, Navanagar, and Gokul Road.",
  keywords:
    "houses for rent in Hubli, flats for rent in Hubli, 2bhk for rent in Vidyanagar Hubli, rental homes Hubli, apartment rent Keshwapur, Namma Property Hubli",
  alternates: {
    canonical: "/rent-in-hubli",
  },
  openGraph: {
    title: "Houses & Flats for Rent in Hubli | Direct Owner Listings",
    description: "Explore 100% verified rental homes in Hubli. Real photos, zero brokerage.",
    url: "https://www.nammaproperty.in/rent-in-hubli",
    siteName: "Namma Property",
  },
};

const config: SeoLandingConfig = {
  title: "Houses & Flats for Rent in Hubli",
  metaH1: "Houses for Rent in Hubli",
  subtitle:
    "Discover verified 1BHK, 2BHK, 3BHK rental apartments and independent houses directly from property owners across Hubballi.",
  city: "Hubli",
  category: "all_rent",
  localities: [
    "Vidyanagar",
    "Keshwapur",
    "Shirur Park",
    "Deshpande Nagar",
    "Gokul Road",
    "Navanagar",
    "Akshay Park",
    "Unkal",
  ],
  canonicalUrl: "/rent-in-hubli",
  averageRentText: "Average 2BHK Rent: ₹9,000 – ₹18,000/mo",
  introDescription:
    "Hubli (Hubballi) is North Karnataka's premier commercial hub, renowned for top educational institutions like BVB (KLE Tech), prestigious healthcare centers, and seamless connectivity via the HDBRTS corridor and Hubli Airport. Prime residential hubs like Vidyanagar, Shirur Park, and Deshpande Nagar offer upscale family homes, while Keshwapur and Gokul Road provide convenient access to railway junctions and industrial centers.",
  popularFeatures: [
    "Direct Landlord Phone & WhatsApp Contact",
    "Proximity to HDBRTS Hubli-Dharwad Corridor",
    "Verified HDMC Water & Power Backup Specs",
  ],
  faqs: [
    {
      question: "What is the average rent for a 2BHK house in Hubli?",
      answer:
        "The average monthly rent for a 2BHK flat or independent house in Hubli ranges between ₹8,500 and ₹18,000 depending on the locality. Premium localities such as Vidyanagar and Shirur Park typically range from ₹12,000 to ₹22,000, whereas areas like Navanagar and Gokul Road start around ₹8,000 to ₹12,000.",
    },
    {
      question: "Are there zero-brokerage rental properties in Hubli on Namma Property?",
      answer:
        "Yes! Namma Property connects you directly with house and apartment owners in Hubli. You can call or WhatsApp owners directly without paying middleman brokerage commissions.",
    },
    {
      question: "Which are the best residential localities for families in Hubli?",
      answer:
        "Top residential localities for families in Hubli include Vidyanagar (near educational centers), Shirur Park, Keshwapur (close to railway station), Akshay Park, and Deshpande Nagar, known for green parks, reputed schools, and safe neighborhoods.",
    },
  ],
};

export default function RentInHubliPage() {
  return <SeoLandingPage config={config} />;
}